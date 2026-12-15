import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { ArtifactId, ArtifactLocationState, RenderQuality } from '../types/artifacts';
import { soundEngine } from '../audio/soundEngine';
import { createAllArtifacts3D, type Artifact3DEntry } from './artifacts3d';
import {
  createBoxLidLabelTexture,
  createContactShadowTexture,
  createCrateWoodTexture,
  createEngravedBottomMessageTexture,
  createHardwoodTableTexture,
  createLinenPackingTexture,
  createSurinameFlagTexture,
} from './textures';

export interface SceneCallbacks {
  onBoxOpened: () => void;
  onHoverArtifact: (id: ArtifactId | null, isBoxHover: boolean) => void;
  onSelectArtifact: (id: ArtifactId) => void;
  onReady: () => void;
}

// Module-level reusable math helpers (zero GC inside animation loop)
const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _quatA = new THREE.Quaternion();
const _quatB = new THREE.Quaternion();
const _eulerA = new THREE.Euler();
const _mouse = new THREE.Vector2();

export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export class SurinameSceneController {
  private container: HTMLElement;
  private callbacks: SceneCallbacks;
  private isSoftwareGl: boolean;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;
  private raycaster = new THREE.Raycaster();
  private clock = new THREE.Clock();

  private frameId = 0;
  private disposed = false;
  private quality: RenderQuality = 'high';

  // Scene state
  private boxState: 'sealed' | 'opening' | 'open' = 'sealed';
  private finaleMode = false;
  private artifactStates: Record<ArtifactId, ArtifactLocationState>;
  private artifacts: Record<ArtifactId, Artifact3DEntry>;
  private inspectingId: ArtifactId | null = null;
  private hoveredId: ArtifactId | null = null;
  private hoveredBox = false;

  // Box, Seal & Hidden Finale Reveal state
  private lidPivot!: THREE.Group;
  private lidTargetAngle = 0;
  private lidCurrentAngle = 0;
  private sealGroup!: THREE.Group;
  private sealLeft!: THREE.Mesh;
  private sealRight!: THREE.Mesh;
  private boxHitProxy!: THREE.Mesh;
  private sealBreakProgress = 0;
  private engravedPlaque!: THREE.Mesh;
  private engravedMat!: THREE.MeshStandardMaterial;
  private linenPadMesh!: THREE.Mesh;
  private linenMat!: THREE.MeshStandardMaterial;
  private finaleLight!: THREE.PointLight;
  private finaleRevealProgress = 0;

  // Lighting
  private keyLight!: THREE.DirectionalLight;
  private hemiLight!: THREE.HemisphereLight;
  private boxInteriorLight!: THREE.PointLight;
  private inspectSpotlight!: THREE.SpotLight;

  // Environment animation
  private dustPoints!: THREE.Points;
  private flagGeometry!: THREE.PlaneGeometry;
  private flagBasePositions!: Float32Array;
  private foliageGroups: THREE.Group[] = [];

  // Camera transition targets
  private cameraGoalPos = new THREE.Vector3(0.45, 2.75, 4.1);
  private cameraGoalTarget = new THREE.Vector3(0, 0.35, 0);
  private cameraTransitioning = false;

  // Inspection manual rotation drag
  private isDraggingInspectObject = false;
  private pointerDownPos = { x: 0, y: 0 };
  private inspectUserYaw = 0;
  private inspectUserPitch = 0;
  private inspectZoomOffset = 0;
  private lastRaycastTime = 0;

  constructor(container: HTMLElement, callbacks: SceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareWebGL();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1a12);
    this.scene.fog = new THREE.FogExp2(0x0c1a12, 0.055);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 45);
    this.camera.position.set(0.45, 2.75, 4.1);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // Studio IBL reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.35, 0);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 1.7;
    this.controls.maxDistance = 7.2;
    this.controls.minPolarAngle = 0.2;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.12;
    this.controls.addEventListener('start', () => {
      // Yield scripted camera glide when presenter manually orbits
      this.cameraTransitioning = false;
    });

    this.raycaster.layers.set(1);

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();

    this.setupLighting();
    this.buildEnvironment(maxAniso);
    this.buildWoodenBox(maxAniso);
    this.buildSurinameFlag(maxAniso);

    this.artifacts = createAllArtifacts3D(maxAniso);
    this.artifactStates = {
      letter: 'inside_box',
      atlas: 'inside_box',
      identity_cards: 'inside_box',
      migration_map: 'inside_box',
      language_book: 'inside_box',
      postcards: 'inside_box',
      festivals: 'inside_box',
      recipes: 'inside_box',
      currency: 'inside_box',
      dossier: 'inside_box',
    };

    (Object.keys(this.artifacts) as ArtifactId[]).forEach((id) => {
      const entry = this.artifacts[id];
      entry.root.position.copy(entry.boxPos);
      entry.root.rotation.copy(entry.boxRot);
      this.scene.add(entry.root);
    });

    this.bindEvents();

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.callbacks.onReady();
    this.tick();
  }

  private setupLighting(): void {
    // Cool rainforest sky / warm wood bounce fill
    this.hemiLight = new THREE.HemisphereLight(0xa3c9b0, 0x3b2414, 0.65);
    this.scene.add(this.hemiLight);

    // Warm tropical sunlight entering from left-front
    this.keyLight = new THREE.DirectionalLight(0xffe7bd, 2.35);
    this.keyLight.position.set(-4.5, 6.2, 3.8);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1536, 1536);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 16;
    const d = 4.6;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.02;
    this.scene.add(this.keyLight);

    // Subtle cool-emerald rim light from back-right
    const rimLight = new THREE.DirectionalLight(0x7cb89a, 0.65);
    rimLight.position.set(4.5, 3.5, -4.5);
    this.scene.add(rimLight);

    // Warm museum interior accent light when lid opens
    this.boxInteriorLight = new THREE.PointLight(0xffcf87, 0, 3.8, 1.8);
    this.boxInteriorLight.position.set(0, 1.18, 0.2);
    this.scene.add(this.boxInteriorLight);

    // Golden warm spotlight strictly for finale reveal of engraved bottom plaque
    this.finaleLight = new THREE.PointLight(0xffd782, 0, 2.8, 1.7);
    this.finaleLight.position.set(0, 0.95, 0.12);
    this.scene.add(this.finaleLight);

    // Soft spotlight for inspected artifact
    this.inspectSpotlight = new THREE.SpotLight(0xfff0d4, 0, 8, Math.PI / 5, 0.55, 1.4);
    this.inspectSpotlight.position.set(-1.2, 3.4, 2.5);
    this.inspectSpotlight.target.position.set(-0.85, 1.35, 1.3);
    this.scene.add(this.inspectSpotlight);
    this.scene.add(this.inspectSpotlight.target);
  }

  private buildEnvironment(maxAniso: number): void {
    // Hardwood Table
    const tableTex = createHardwoodTableTexture(maxAniso);
    const tableGeo = new THREE.BoxGeometry(11.5, 0.36, 7.2);
    const tableMat = new THREE.MeshStandardMaterial({
      map: tableTex,
      roughness: 0.58,
      metalness: 0.04,
    });
    const table = new THREE.Mesh(tableGeo, tableMat);
    table.position.set(0, -0.18, 0.2);
    table.receiveShadow = true;
    this.scene.add(table);

    // Subtle table beveled brass trim border
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x5c3e24,
      roughness: 0.45,
      metalness: 0.18,
    });
    const tableRim = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.08, 7.3), trimMat);
    tableRim.position.set(0, -0.04, 0.2);
    tableRim.receiveShadow = true;
    this.scene.add(tableRim);

    // Contact shadow plane directly under box (prevents floating look)
    const shadowTex = createContactShadowTexture();
    const boxShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.65, 2.38),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    boxShadow.rotation.x = -Math.PI / 2;
    boxShadow.position.set(0, 0.002, 0);
    this.scene.add(boxShadow);

    // Background tropical foliage silhouettes (palm/monstera fronds in soft background)
    const leafMat1 = new THREE.MeshStandardMaterial({
      color: 0x1a4229,
      roughness: 0.65,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const leafMat2 = new THREE.MeshStandardMaterial({
      color: 0x255736,
      roughness: 0.6,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });

    const leafPositions = [
      { x: -4.8, y: 0.6, z: -3.8, rotY: 0.5, scale: 1.15 },
      { x: -3.6, y: 1.1, z: -4.4, rotY: 0.2, scale: 1.3 },
      { x: 4.5, y: 0.7, z: -3.6, rotY: -0.6, scale: 1.2 },
      { x: 3.4, y: 1.2, z: -4.5, rotY: -0.25, scale: 1.35 },
      { x: 0.2, y: 1.6, z: -5.0, rotY: 0.05, scale: 1.4 },
    ];

    leafPositions.forEach((cfg, idx) => {
      const palmGroup = new THREE.Group();
      palmGroup.position.set(cfg.x, cfg.y, cfg.z);
      palmGroup.rotation.y = cfg.rotY;
      palmGroup.scale.setScalar(cfg.scale);

      const frondShape = new THREE.Shape();
      frondShape.moveTo(0, 0);
      frondShape.quadraticCurveTo(0.45, 0.9, 0.12, 2.2);
      frondShape.quadraticCurveTo(0, 2.45, -0.12, 2.2);
      frondShape.quadraticCurveTo(-0.45, 0.9, 0, 0);
      const frondGeo = new THREE.ShapeGeometry(frondShape, 10);

      for (let f = 0; f < 5; f++) {
        const frond = new THREE.Mesh(frondGeo, f % 2 === 0 ? leafMat1 : leafMat2);
        frond.rotation.z = (f - 2) * 0.34;
        frond.rotation.x = 0.25 + (f % 2) * 0.12;
        palmGroup.add(frond);
      }

      palmGroup.userData = { phase: idx * 1.3, baseRotZ: palmGroup.rotation.z };
      this.scene.add(palmGroup);
      this.foliageGroups.push(palmGroup);
    });

    // Floating dust motes in the warm sunbeam
    const count = 130;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 1] = 0.3 + Math.random() * 2.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xfbe5b6,
      size: 0.028,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dustPoints);
  }

  private buildWoodenBox(maxAniso: number): void {
    const boxGroup = new THREE.Group();
    const crateTex = createCrateWoodTexture(maxAniso, '#6b4529');
    const innerWoodTex = createCrateWoodTexture(maxAniso, '#4b2f1c');
    const linenTex = createLinenPackingTexture(maxAniso);
    const lidLabelTex = createBoxLidLabelTexture(maxAniso);
    const engravedTex = createEngravedBottomMessageTexture(maxAniso);

    const outerWoodMat = new THREE.MeshStandardMaterial({
      map: crateTex,
      roughness: 0.62,
      metalness: 0.05,
    });
    const innerWoodMat = new THREE.MeshStandardMaterial({
      map: innerWoodTex,
      roughness: 0.72,
      metalness: 0.03,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.25,
      metalness: 0.88,
    });

    const W = 2.94;
    const D = 1.80;
    const H = 0.56;
    const T = 0.09;

    // Base floor (top surface at y = 0.072)
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(W, 0.072, D), innerWoodMat);
    bottom.position.y = 0.036;
    bottom.receiveShadow = true;
    bottom.castShadow = true;
    boxGroup.add(bottom);

    // Natural woven linen interior bed (covers floor completely while artifacts are inside)
    this.linenMat = new THREE.MeshStandardMaterial({
      map: linenTex,
      roughness: 0.92,
      metalness: 0.01,
      transparent: true,
      opacity: 1,
    });
    this.linenPadMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W - T * 2 - 0.01, 0.008, D - T * 2 - 0.01),
      this.linenMat
    );
    this.linenPadMesh.position.y = 0.075;
    this.linenPadMesh.receiveShadow = true;
    boxGroup.add(this.linenPadMesh);

    // Final engraved bottom message plaque: strictly hidden until box is 100% empty!
    this.engravedMat = new THREE.MeshStandardMaterial({
      map: engravedTex,
      roughness: 0.48,
      metalness: 0.16,
      emissive: new THREE.Color(0xc59b47),
      emissiveMap: engravedTex,
      emissiveIntensity: 0,
      transparent: true,
      opacity: 0,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    this.engravedPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.34, D - 0.32),
      this.engravedMat
    );
    this.engravedPlaque.rotation.x = -Math.PI / 2;
    this.engravedPlaque.position.y = 0.079;
    this.engravedPlaque.receiveShadow = true;
    this.engravedPlaque.visible = false;
    boxGroup.add(this.engravedPlaque);

    // 4 Box walls
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, T), outerWoodMat);
    frontWall.position.set(0, H / 2, D / 2 - T / 2);
    frontWall.castShadow = true;
    frontWall.receiveShadow = true;
    boxGroup.add(frontWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, T), outerWoodMat);
    backWall.position.set(0, H / 2, -D / 2 + T / 2);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    boxGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(T, H, D - T * 2), outerWoodMat);
    leftWall.position.set(-W / 2 + T / 2, H / 2, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    boxGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(T, H, D - T * 2), outerWoodMat);
    rightWall.position.set(W / 2 - T / 2, H / 2, 0);
    rightWall.castShadow = true;
    rightWall.receiveShadow = true;
    boxGroup.add(rightWall);

    // Subtle interior perimeter molding strips (no artificial grid dividers!)
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x3b2213, roughness: 0.78 });
    const innerWallTopFront = new THREE.Mesh(new THREE.BoxGeometry(W - T * 2, 0.025, 0.02), rimMat);
    innerWallTopFront.position.set(0, 0.088, D / 2 - T - 0.01);
    boxGroup.add(innerWallTopFront);
    const innerWallTopBack = new THREE.Mesh(new THREE.BoxGeometry(W - T * 2, 0.025, 0.02), rimMat);
    innerWallTopBack.position.set(0, 0.088, -D / 2 + T + 0.01);
    boxGroup.add(innerWallTopBack);

    // Brass corner brackets
    const cornerOffsets = [
      [-W / 2, D / 2],
      [W / 2, D / 2],
      [-W / 2, -D / 2],
      [W / 2, -D / 2],
    ];
    cornerOffsets.forEach(([cx, cz]) => {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), brassMat);
      bracket.position.set(cx * 0.985, 0.07, cz * 0.985);
      bracket.castShadow = true;
      boxGroup.add(bracket);
    });

    // Hinges on back edge
    [-0.9, 0.9].forEach((hx) => {
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 12), brassMat);
      hinge.rotation.z = Math.PI / 2;
      hinge.position.set(hx, H, -D / 2);
      boxGroup.add(hinge);
    });

    // Front brass clasp plate
    const claspBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.03), brassMat);
    claspBase.position.set(0, H - 0.08, D / 2 + 0.015);
    boxGroup.add(claspBase);

    // Hinged Lid Group (pivots at back edge z = -D/2, y = H)
    this.lidPivot = new THREE.Group();
    this.lidPivot.position.set(0, H, -D / 2);

    const lidGeo = new THREE.BoxGeometry(W + 0.04, 0.08, D + 0.04);
    const lidMaterials = [
      outerWoodMat,
      outerWoodMat,
      new THREE.MeshStandardMaterial({ map: lidLabelTex, roughness: 0.52, metalness: 0.05 }),
      innerWoodMat,
      outerWoodMat,
      outerWoodMat,
    ];
    const lidMesh = new THREE.Mesh(lidGeo, lidMaterials);
    lidMesh.position.set(0, 0.04, D / 2);
    lidMesh.castShadow = true;
    lidMesh.receiveShadow = true;
    this.lidPivot.add(lidMesh);

    // Brass rim trim on lid
    const lidFrontClasp = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.03), brassMat);
    lidFrontClasp.position.set(0, 0.01, D + 0.025);
    this.lidPivot.add(lidFrontClasp);

    boxGroup.add(this.lidPivot);

    // Breakable 2-piece Red Wax Seal on front clasp
    this.sealGroup = new THREE.Group();
    this.sealGroup.position.set(0, H - 0.01, D / 2 + 0.045);

    const waxMat = new THREE.MeshStandardMaterial({
      color: 0x991b22,
      roughness: 0.34,
      metalness: 0.1,
    });
    const halfGeoL = new THREE.CylinderGeometry(0.11, 0.12, 0.035, 16, 1, false, 0, Math.PI);
    halfGeoL.rotateX(Math.PI / 2);
    this.sealLeft = new THREE.Mesh(halfGeoL, waxMat);
    this.sealGroup.add(this.sealLeft);

    const halfGeoR = new THREE.CylinderGeometry(0.11, 0.12, 0.035, 16, 1, false, Math.PI, Math.PI);
    halfGeoR.rotateX(Math.PI / 2);
    this.sealRight = new THREE.Mesh(halfGeoR, waxMat);
    this.sealGroup.add(this.sealRight);

    // Gold star stamp on wax seal
    const starDot = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.04, 5), brassMat);
    starDot.rotation.x = Math.PI / 2;
    this.sealLeft.add(starDot);

    boxGroup.add(this.sealGroup);

    // Invisible click hitbox for sealed box on Layer 1
    this.boxHitProxy = new THREE.Mesh(
      new THREE.BoxGeometry(W + 0.2, H + 0.25, D + 0.2),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.boxHitProxy.position.set(0, (H + 0.25) / 2, 0);
    this.boxHitProxy.layers.set(1);
    this.boxHitProxy.userData = { isBoxProxy: true };
    boxGroup.add(this.boxHitProxy);

    this.scene.add(boxGroup);
  }

  private buildSurinameFlag(maxAniso: number): void {
    const flagGroup = new THREE.Group();
    flagGroup.position.set(-2.05, 0, -1.45);

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.24,
      metalness: 0.9,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.04, 20), brassMat);
    base.position.y = 0.02;
    base.castShadow = true;
    flagGroup.add(base);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 1.05, 12), brassMat);
    pole.position.y = 0.54;
    pole.castShadow = true;
    flagGroup.add(pole);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 12), brassMat);
    finial.position.y = 1.08;
    flagGroup.add(finial);

    const flagTex = createSurinameFlagTexture(maxAniso);
    this.flagGeometry = new THREE.PlaneGeometry(0.56, 0.36, 14, 8);
    this.flagGeometry.translate(0.28, 0, 0);
    this.flagBasePositions = Float32Array.from(this.flagGeometry.attributes.position.array);

    const flagMat = new THREE.MeshStandardMaterial({
      map: flagTex,
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const flagMesh = new THREE.Mesh(this.flagGeometry, flagMat);
    flagMesh.position.set(0, 0.87, 0);
    flagMesh.rotation.y = 0.28;
    flagMesh.castShadow = true;
    flagGroup.add(flagMesh);

    this.scene.add(flagGroup);
  }

  private onContextLost = (e: Event): void => {
    e.preventDefault();
  };

  private bindEvents(): void {
    const dom = this.renderer.domElement;
    dom.addEventListener('pointermove', this.onPointerMove);
    dom.addEventListener('pointerdown', this.onPointerDown);
    dom.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('wheel', this.onWheel, { passive: true });
    dom.addEventListener('webglcontextlost', this.onContextLost);
    window.addEventListener('resize', this.onResize);
  }

  private updateMouse(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    _mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    _mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onPointerDown = (e: PointerEvent): void => {
    soundEngine.unlock();
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
    if (this.inspectingId) {
      // Allow dragging left viewport area to rotate inspected 3D artifact
      const rect = this.renderer.domElement.getBoundingClientRect();
      if (e.clientX - rect.left < rect.width * 0.56) {
        this.isDraggingInspectObject = true;
        this.controls.enabled = false;
      }
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (this.isDraggingInspectObject && this.inspectingId) {
      const dx = e.movementX || 0;
      const dy = e.movementY || 0;
      this.inspectUserYaw += dx * 0.009;
      this.inspectUserPitch = THREE.MathUtils.clamp(
        this.inspectUserPitch + dy * 0.009,
        -0.75,
        0.75
      );
      return;
    }

    if (this.inspectingId || this.finaleMode) {
      this.renderer.domElement.style.cursor = this.inspectingId ? 'grab' : 'default';
      return;
    }

    const now = performance.now();
    if (now - this.lastRaycastTime < 35) return;
    this.lastRaycastTime = now;

    this.updateMouse(e);
    this.raycaster.setFromCamera(_mouse, this.camera);

    if (this.boxState === 'sealed') {
      const hits = this.raycaster.intersectObject(this.boxHitProxy, false);
      const isHit = hits.length > 0;
      if (isHit !== this.hoveredBox) {
        this.hoveredBox = isHit;
        this.renderer.domElement.style.cursor = isHit ? 'pointer' : 'grab';
        this.callbacks.onHoverArtifact(null, isHit);
        if (isHit) soundEngine.playHover();
      }
      return;
    }

    if (this.boxState === 'open') {
      const proxies = (Object.keys(this.artifacts) as ArtifactId[]).map(
        (id) => this.artifacts[id].hitProxy
      );
      const hits = this.raycaster.intersectObjects(proxies, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.artifactId as ArtifactId) : null;

      if (hitId !== this.hoveredId) {
        this.hoveredId = hitId;
        this.renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        this.callbacks.onHoverArtifact(hitId, false);
        if (hitId) soundEngine.playHover();
      }
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (this.isDraggingInspectObject) {
      this.isDraggingInspectObject = false;
      this.controls.enabled = false; // Keep OrbitControls paused while inspecting artifact
    }

    const dist = Math.hypot(
      e.clientX - this.pointerDownPos.x,
      e.clientY - this.pointerDownPos.y
    );
    if (dist > 7) return; // Was a drag/orbit, not a click

    if (this.inspectingId || this.finaleMode) return;

    this.updateMouse(e);
    this.raycaster.setFromCamera(_mouse, this.camera);

    if (this.boxState === 'sealed') {
      const hits = this.raycaster.intersectObject(this.boxHitProxy, false);
      if (hits.length > 0) {
        this.openBox();
      }
      return;
    }

    if (this.boxState === 'open') {
      const proxies = (Object.keys(this.artifacts) as ArtifactId[]).map(
        (id) => this.artifacts[id].hitProxy
      );
      const hits = this.raycaster.intersectObjects(proxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.artifactId as ArtifactId;
        this.selectArtifact(hitId);
      }
    }
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.inspectingId) return;
    this.inspectZoomOffset = THREE.MathUtils.clamp(
      this.inspectZoomOffset + e.deltaY * 0.0012,
      -0.35,
      0.45
    );
  };

  private onResize = (): void => {
    if (this.disposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  public openBox(): void {
    if (this.boxState !== 'sealed') return;
    this.boxState = 'opening';
    this.hoveredBox = false;
    this.callbacks.onHoverArtifact(null, false);
    this.boxHitProxy.layers.set(0); // Remove from raycast layer 1

    soundEngine.playClick();
    setTimeout(() => soundEngine.playSealBreak(), 90);
    setTimeout(() => soundEngine.playLidOpen(), 360);

    setTimeout(() => {
      this.lidTargetAngle = -1.92; // Open hinged lid gracefully backward
      this.cameraGoalPos.set(0, 2.88, 2.28);
      this.cameraGoalTarget.set(0, 0.16, 0.05);
      this.cameraTransitioning = true;
      this.boxState = 'open';
      this.callbacks.onBoxOpened();
    }, 340);
  }

  public selectArtifact(id: ArtifactId): void {
    if (this.boxState !== 'open' || this.inspectingId === id) return;
    this.inspectingId = id;
    this.hoveredId = null;
    this.callbacks.onHoverArtifact(null, false);
    this.artifactStates[id] = 'inspecting';
    this.inspectUserYaw = 0;
    this.inspectUserPitch = 0;
    this.inspectZoomOffset = 0;
    this.controls.enabled = false;

    // Move camera to clean presentation framing so inspected 3D object sits on left while editorial sheet opens on right
    this.cameraGoalPos.set(0, 2.15, 2.85);
    this.cameraGoalTarget.set(0, 0.35, 0.25);
    this.cameraTransitioning = true;

    soundEngine.playClick();
    const metaSoundMap: Record<ArtifactId, string> = {
      letter: 'envelope',
      atlas: 'map',
      identity_cards: 'card',
      migration_map: 'ribbon',
      language_book: 'book',
      postcards: 'postcard',
      festivals: 'festival',
      recipes: 'recipe',
      currency: 'banknote',
      dossier: 'folder',
    };
    setTimeout(() => soundEngine.playArtifactOpen(metaSoundMap[id]), 180);

    this.callbacks.onSelectArtifact(id);
  }

  public placeArtifactOnTable(id: ArtifactId): void {
    if (this.inspectingId === id) {
      this.inspectingId = null;
    }
    this.artifactStates[id] = 'on_table';
    this.controls.enabled = true;
    this.cameraGoalPos.set(0, 3.05, 2.95);
    this.cameraGoalTarget.set(0, 0.12, 0.1);
    this.cameraTransitioning = true;
    soundEngine.playTablePlace();
  }

  public returnArtifactToBox(id: ArtifactId): void {
    if (this.inspectingId === id) {
      this.inspectingId = null;
    }
    this.artifactStates[id] = 'inside_box';
    this.controls.enabled = true;
    this.cameraGoalPos.set(0, 2.88, 2.28);
    this.cameraGoalTarget.set(0, 0.16, 0.05);
    this.cameraTransitioning = true;
    soundEngine.playClick();
  }

  public triggerFinale(): void {
    this.finaleMode = true;
    this.inspectingId = null;
    this.controls.enabled = true;
    this.engravedPlaque.visible = true;
    // Glide camera directly above the empty box to reveal the engraved bottom message
    this.cameraGoalPos.set(0, 2.38, 0.78);
    this.cameraGoalTarget.set(0, 0.08, 0.02);
    this.cameraTransitioning = true;
    soundEngine.playCompletion();
  }

  public resetCamera(): void {
    if (this.inspectingId) return;
    if (this.boxState === 'sealed') {
      this.cameraGoalPos.set(0.45, 2.75, 4.1);
      this.cameraGoalTarget.set(0, 0.35, 0);
    } else if (this.finaleMode) {
      this.cameraGoalPos.set(0, 2.38, 0.78);
      this.cameraGoalTarget.set(0, 0.08, 0.02);
    } else {
      this.cameraGoalPos.set(0, 2.88, 2.28);
      this.cameraGoalTarget.set(0, 0.16, 0.05);
    }
    this.cameraTransitioning = true;
  }

  public rotateInspectPreview(deltaYaw: number): void {
    this.inspectUserYaw += deltaYaw;
  }

  public resetSession(): void {
    this.finaleMode = false;
    this.finaleRevealProgress = 0;
    this.engravedPlaque.visible = false;
    this.engravedMat.opacity = 0;
    this.engravedMat.emissiveIntensity = 0;
    this.linenPadMesh.visible = true;
    this.linenMat.opacity = 1;
    this.finaleLight.intensity = 0;

    this.inspectingId = null;
    this.hoveredId = null;
    this.hoveredBox = false;
    this.boxState = 'sealed';
    this.lidTargetAngle = 0;
    this.lidCurrentAngle = 0;
    this.lidPivot.rotation.x = 0;
    this.sealBreakProgress = 0;
    this.sealGroup.visible = true;
    this.sealLeft.position.set(0, 0, 0);
    this.sealLeft.rotation.set(0, 0, 0);
    this.sealRight.position.set(0, 0, 0);
    this.sealRight.rotation.set(0, 0, 0);
    this.boxHitProxy.layers.set(1);
    this.controls.enabled = true;

    (Object.keys(this.artifacts) as ArtifactId[]).forEach((id) => {
      this.artifactStates[id] = 'inside_box';
      const entry = this.artifacts[id];
      entry.openProgress = 0;
      entry.updateOpenState(0);
      entry.root.position.copy(entry.boxPos);
      entry.root.rotation.copy(entry.boxRot);
    });

    this.cameraGoalPos.set(0.45, 2.75, 4.1);
    this.cameraGoalTarget.set(0, 0.35, 0);
    this.cameraTransitioning = true;
  }

  public setQuality(q: RenderQuality): void {
    this.quality = q;
    if (this.isSoftwareGl) return;
    this.renderer.setPixelRatio(
      q === 'high' ? Math.min(window.devicePixelRatio, 2) : 1
    );
    this.renderer.shadowMap.enabled = q === 'high';
    this.dustPoints.visible = q === 'high';
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || !gl.fenceSync) {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick = (): void => {
    if (this.disposed) return;
    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    // 1. Wax seal breaking animation
    if (this.boxState !== 'sealed' && this.sealBreakProgress < 1) {
      this.sealBreakProgress = Math.min(1, this.sealBreakProgress + dt * 2.2);
      const p = this.sealBreakProgress;
      this.sealLeft.position.set(-p * 0.22, -p * p * 0.45, p * 0.14);
      this.sealLeft.rotation.set(p * 1.4, -p * 0.9, p * 1.2);
      this.sealRight.position.set(p * 0.22, -p * p * 0.45, p * 0.16);
      this.sealRight.rotation.set(p * 1.1, p * 0.8, -p * 1.1);
      if (p >= 1) this.sealGroup.visible = false;
    }

    // 2. Smooth lid opening
    this.lidCurrentAngle = THREE.MathUtils.damp(
      this.lidCurrentAngle,
      this.lidTargetAngle,
      4.2,
      dt
    );
    this.lidPivot.rotation.x = this.lidCurrentAngle;

    // 3. Ambient tropical foliage sway & dust drift
    for (let i = 0; i < this.foliageGroups.length; i++) {
      const g = this.foliageGroups[i];
      const phase = (g.userData.phase as number) || 0;
      g.rotation.z = Math.sin(elapsed * 0.75 + phase) * 0.035;
    }
    if (this.dustPoints.visible) {
      this.dustPoints.rotation.y = elapsed * 0.02;
      this.dustPoints.position.y = Math.sin(elapsed * 0.5) * 0.04;
    }

    // 4. Gentle cloth flag wave
    const posAttr = this.flagGeometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const bx = this.flagBasePositions[i * 3];
      const by = this.flagBasePositions[i * 3 + 1];
      const factor = Math.max(0, bx / 0.56);
      const zWave = Math.sin(bx * 10 - elapsed * 3.4 + by * 3) * 0.028 * factor;
      posAttr.setZ(i, zWave);
    }
    posAttr.needsUpdate = true;

    // 5. Lighting mood damping during inspection
    const isInspecting = this.inspectingId !== null;
    this.keyLight.intensity = THREE.MathUtils.damp(
      this.keyLight.intensity,
      isInspecting ? 1.15 : 2.35,
      5,
      dt
    );
    this.hemiLight.intensity = THREE.MathUtils.damp(
      this.hemiLight.intensity,
      isInspecting ? 0.35 : 0.65,
      5,
      dt
    );
    this.boxInteriorLight.intensity = THREE.MathUtils.damp(
      this.boxInteriorLight.intensity,
      this.boxState === 'open' ? (isInspecting ? 0.45 : 1.35) : 0,
      4,
      dt
    );
    this.inspectSpotlight.intensity = THREE.MathUtils.damp(
      this.inspectSpotlight.intensity,
      isInspecting ? 3.4 : 0,
      6,
      dt
    );

    // 5b. Smooth reveal of hidden engraved message ONLY when finaleMode is active
    if (this.finaleMode) {
      this.finaleRevealProgress = THREE.MathUtils.damp(this.finaleRevealProgress, 1, 2.4, dt);
      const p = this.finaleRevealProgress;
      this.engravedPlaque.visible = true;
      this.engravedMat.opacity = Math.min(1, p * 1.12);
      this.engravedMat.emissiveIntensity = p * 0.28;
      this.linenMat.opacity = Math.max(0, 1 - p * 1.15);
      if (this.linenMat.opacity <= 0.02) {
        this.linenPadMesh.visible = false;
      }
      this.finaleLight.intensity = p * 2.2;
    }

    // 6. Camera glide damping
    if (this.cameraTransitioning) {
      this.camera.position.x = THREE.MathUtils.damp(
        this.camera.position.x,
        this.cameraGoalPos.x,
        4.5,
        dt
      );
      this.camera.position.y = THREE.MathUtils.damp(
        this.camera.position.y,
        this.cameraGoalPos.y,
        4.5,
        dt
      );
      this.camera.position.z = THREE.MathUtils.damp(
        this.camera.position.z,
        this.cameraGoalPos.z,
        4.5,
        dt
      );

      this.controls.target.x = THREE.MathUtils.damp(
        this.controls.target.x,
        this.cameraGoalTarget.x,
        4.5,
        dt
      );
      this.controls.target.y = THREE.MathUtils.damp(
        this.controls.target.y,
        this.cameraGoalTarget.y,
        4.5,
        dt
      );
      this.controls.target.z = THREE.MathUtils.damp(
        this.controls.target.z,
        this.cameraGoalTarget.z,
        4.5,
        dt
      );

      const distPos = this.camera.position.distanceTo(this.cameraGoalPos);
      if (distPos < 0.015) {
        this.cameraTransitioning = false;
      }
    }
    this.controls.update();

    // 7. Update all 10 3D artifacts smoothly (position, rotation, hover lift, highlight, open/unfold)
    const ids = Object.keys(this.artifacts) as ArtifactId[];
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const entry = this.artifacts[id];
      const state = this.artifactStates[id];
      const isHovered = this.hoveredId === id && !isInspecting && !this.finaleMode;

      if (state === 'inspecting') {
        // Compute world inspection position to the left-center of the camera view
        _vec3A.set(-0.56, -0.02, -1.28 - this.inspectZoomOffset);
        _vec3A.applyQuaternion(this.camera.quaternion).add(this.camera.position);

        _eulerA.set(
          entry.inspectRot.x + this.inspectUserPitch,
          entry.inspectRot.y + this.inspectUserYaw,
          entry.inspectRot.z
        );
        _quatA.setFromEuler(_eulerA);
        _quatA.premultiply(this.camera.quaternion);
        _vec3B.copy(_vec3A);
        entry.openProgress = THREE.MathUtils.damp(entry.openProgress, 1, 4.8, dt);
      } else if (state === 'on_table') {
        _vec3B.copy(entry.tablePos);
        if (isHovered) _vec3B.y += 0.06;
        _quatA.setFromEuler(entry.tableRot);
        entry.openProgress = THREE.MathUtils.damp(entry.openProgress, 0, 6.0, dt);
      } else {
        _vec3B.copy(entry.boxPos);
        if (isHovered) _vec3B.y += 0.06;
        _quatA.setFromEuler(entry.boxRot);
        entry.openProgress = THREE.MathUtils.damp(entry.openProgress, 0, 6.0, dt);
      }

      entry.updateOpenState(entry.openProgress);

      entry.root.position.x = THREE.MathUtils.damp(entry.root.position.x, _vec3B.x, 7.5, dt);
      entry.root.position.y = THREE.MathUtils.damp(entry.root.position.y, _vec3B.y, 7.5, dt);
      entry.root.position.z = THREE.MathUtils.damp(entry.root.position.z, _vec3B.z, 7.5, dt);

      _quatB.copy(entry.root.quaternion);
      _quatB.slerp(_quatA, 1 - Math.exp(-7.5 * dt));
      entry.root.quaternion.copy(_quatB);

      const targetEmissive = isHovered ? 0.24 : 0;
      for (let m = 0; m < entry.materialsToHighlight.length; m++) {
        const mat = entry.materialsToHighlight[m];
        mat.emissive.setHex(0xc59b47);
        mat.emissiveIntensity = THREE.MathUtils.damp(
          mat.emissiveIntensity,
          targetEmissive,
          10,
          dt
        );
      }
    }

    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointermove', this.onPointerMove);
    dom.removeEventListener('pointerdown', this.onPointerDown);
    dom.removeEventListener('pointerup', this.onPointerUp);
    dom.removeEventListener('wheel', this.onWheel);
    dom.removeEventListener('webglcontextlost', this.onContextLost);
    window.removeEventListener('resize', this.onResize);
    this.controls.dispose();
    this.renderer.dispose();
    if (dom.parentElement === this.container) {
      this.container.removeChild(dom);
    }
  }
}
