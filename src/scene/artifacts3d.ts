import * as THREE from 'three';
import type { ArtifactId } from '../types/artifacts';
import { ASSET_IMAGES } from '../data/surinameData';
import {
  createBanknoteTexture,
  createBookCoverTexture,
  createContactShadowTexture,
  createCrateWoodTexture,
  createDossierCoverTexture,
  createEnvelopeTexture,
  createLetterTextTexture,
  createPaperEdgeTexture,
} from './textures';

export interface Artifact3DEntry {
  id: ArtifactId;
  root: THREE.Group;
  hitProxy: THREE.Mesh;
  materialsToHighlight: THREE.MeshStandardMaterial[];
  boxPos: THREE.Vector3;
  boxRot: THREE.Euler;
  tablePos: THREE.Vector3;
  tableRot: THREE.Euler;
  inspectRot: THREE.Euler;
  openProgress: number;
  updateOpenState: (progress: number) => void;
}

function loadImageTexture(
  loader: THREE.TextureLoader,
  url: string,
  maxAniso: number
): THREE.Texture {
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAniso || 4);
  return tex;
}

function enableShadows(group: THREE.Object3D): void {
  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      if (m.userData.isHitProxy || m.userData.isShadowPlane) return;
      m.castShadow = true;
      m.receiveShadow = true;
    }
  });
}

function makeHitProxy(
  id: ArtifactId,
  w: number,
  h: number,
  d: number,
  offsetY = h * 0.5
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshBasicMaterial({ visible: false });
  const proxy = new THREE.Mesh(geo, mat);
  proxy.position.y = offsetY;
  proxy.userData = { artifactId: id, isHitProxy: true };
  proxy.layers.set(1);
  return proxy;
}

function makeRoundedSlab(w: number, h: number, d: number, bevel = 0.008): THREE.ExtrudeGeometry {
  const hw = w * 0.5 - bevel;
  const hd = d * 0.5 - bevel;
  const r = Math.min(0.015, hw * 0.2, hd * 0.2);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.002, h - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

function addLocalContactShadow(
  parent: THREE.Group,
  shadowTex: THREE.Texture,
  w: number,
  d: number,
  opacity = 0.48
): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity,
    })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.002;
  m.userData.isShadowPlane = true;
  parent.add(m);
  return m;
}

export function createAllArtifacts3D(maxAniso: number): Record<ArtifactId, Artifact3DEntry> {
  const loader = new THREE.TextureLoader();

  const atlasTex = loadImageTexture(loader, ASSET_IMAGES.atlas, maxAniso);
  const mosqueTex = loadImageTexture(loader, ASSET_IMAGES.mosqueSynagogue, maxAniso);
  const cathedralTex = loadImageTexture(loader, ASSET_IMAGES.cathedral, maxAniso);
  const aryaTex = loadImageTexture(loader, '/src/assets/images/arya_dewaker_temple_commons.jpg', maxAniso);
  const cuisineTex = loadImageTexture(loader, ASSET_IMAGES.cuisine, maxAniso);
  const festivalTex = loadImageTexture(loader, ASSET_IMAGES.festivals, maxAniso);
  const craftsTex = loadImageTexture(loader, ASSET_IMAGES.crafts, maxAniso);

  const envelopeTex = createEnvelopeTexture(maxAniso);
  const letterTex = createLetterTextTexture(maxAniso);
  const bookCoverTex = createBookCoverTexture(maxAniso);
  const banknoteTex = createBanknoteTexture(maxAniso);
  const dossierCoverTex = createDossierCoverTexture(maxAniso);
  const paperEdgeTex = createPaperEdgeTexture(maxAniso);
  const woodCrateTex = createCrateWoodTexture(maxAniso, '#5c361e');
  const shadowTex = createContactShadowTexture();

  const entries = {} as Record<ArtifactId, Artifact3DEntry>;

  // ------------------------------------------------------------------
  // 01: LETTER (Thick cotton envelope + visible folded paper edges + raised wax seal)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.68, 0.48);

    const envMat = new THREE.MeshStandardMaterial({
      map: envelopeTex,
      roughness: 0.78,
      metalness: 0.02,
    });
    const paperEdgeMat = new THREE.MeshStandardMaterial({
      map: paperEdgeTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const waxMat = new THREE.MeshStandardMaterial({
      color: 0x8f1a22,
      roughness: 0.28,
      metalness: 0.1,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.25,
      metalness: 0.88,
    });

    // Main padded envelope body with thickness & visible layered inner paper edge
    const envBase = new THREE.Mesh(makeRoundedSlab(0.56, 0.036, 0.38, 0.006), envMat);
    envBase.position.y = 0.02;
    root.add(envBase);

    // Protruding inner letter layers along top slit
    const innerEdge = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.022, 0.04), paperEdgeMat);
    innerEdge.position.set(0, 0.024, -0.175);
    root.add(innerEdge);

    // Hinged triangular-look top flap
    const flapPivot = new THREE.Group();
    flapPivot.position.set(0, 0.039, -0.185);
    const flapGeo = new THREE.BoxGeometry(0.54, 0.012, 0.21);
    flapGeo.translate(0, 0, 0.105);
    const flapMesh = new THREE.Mesh(flapGeo, envMat.clone());
    flapPivot.add(flapMesh);

    // Sculpted raised wax seal + inner crest
    const waxBase = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.022, 22), waxMat);
    waxBase.position.set(0, 0.014, 0.195);
    flapPivot.add(waxBase);

    const waxRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 20), waxMat);
    waxRing.rotation.x = Math.PI / 2;
    waxRing.position.set(0, 0.025, 0.195);
    flapPivot.add(waxRing);

    const waxStar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.008, 5), brassMat);
    waxStar.position.set(0, 0.026, 0.195);
    flapPivot.add(waxStar);
    root.add(flapPivot);

    // Sliding folded letter sheet
    const letterMat = new THREE.MeshStandardMaterial({
      map: letterTex,
      roughness: 0.85,
      metalness: 0.0,
    });
    const letterSheet = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.01, 0.56), letterMat);
    letterSheet.position.set(0, 0.026, 0);
    letterSheet.scale.set(1, 1, 0.52);
    root.add(letterSheet);

    const hitProxy = makeHitProxy('letter', 0.62, 0.22, 0.44);
    root.add(hitProxy);
    enableShadows(root);

    entries.letter = {
      id: 'letter',
      root,
      hitProxy,
      materialsToHighlight: [envMat, waxMat],
      boxPos: new THREE.Vector3(-0.92, 0.105, 0.36),
      boxRot: new THREE.Euler(-0.07, 0.24, 0.04),
      tablePos: new THREE.Vector3(-2.35, 0, -0.95),
      tableRot: new THREE.Euler(0, 0.35, 0),
      inspectRot: new THREE.Euler(0.95, 0.1, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        flapPivot.rotation.x = -p * 2.25;
        letterSheet.position.z = p * 0.34;
        letterSheet.position.y = 0.026 + p * 0.028;
        letterSheet.scale.z = 0.52 + p * 0.48;
      },
    };
  }

  // ------------------------------------------------------------------
  // 02: MULTICULTURAL ATLAS (Thick tri-fold atlas with leather spine & visible page layers)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.6, 0.72);

    const mapMat = new THREE.MeshStandardMaterial({
      map: atlasTex,
      roughness: 0.68,
      metalness: 0.04,
    });
    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x254734,
      roughness: 0.58,
      metalness: 0.12,
    });
    const paperEdgeMat = new THREE.MeshStandardMaterial({
      map: paperEdgeTex,
      roughness: 0.85,
    });
    const brassCornerMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.24,
      metalness: 0.9,
    });

    const centerPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.028, 0.56),
      [paperEdgeMat, paperEdgeMat, mapMat, coverMat, paperEdgeMat, paperEdgeMat]
    );
    centerPanel.position.y = 0.015;
    root.add(centerPanel);

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-0.16, 0.029, 0);
    const leftGeo = new THREE.BoxGeometry(0.24, 0.022, 0.56);
    leftGeo.translate(-0.12, 0, 0);
    const leftPanel = new THREE.Mesh(leftGeo, [
      paperEdgeMat,
      coverMat,
      mapMat,
      coverMat,
      paperEdgeMat,
      paperEdgeMat,
    ]);
    leftPivot.add(leftPanel);
    root.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(0.16, 0.029, 0);
    const rightGeo = new THREE.BoxGeometry(0.24, 0.022, 0.56);
    rightGeo.translate(0.12, 0, 0);
    const rightPanel = new THREE.Mesh(rightGeo, [
      coverMat,
      paperEdgeMat,
      mapMat,
      coverMat,
      paperEdgeMat,
      paperEdgeMat,
    ]);
    rightPivot.add(rightPanel);
    root.add(rightPivot);

    // Brass corner guard on center board
    const corner1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.032, 0.05), brassCornerMat);
    corner1.position.set(0.14, 0.016, 0.26);
    root.add(corner1);

    leftPivot.rotation.z = -Math.PI + 0.18;
    rightPivot.rotation.z = Math.PI - 0.18;

    const hitProxy = makeHitProxy('atlas', 0.44, 0.24, 0.62);
    root.add(hitProxy);
    enableShadows(root);

    entries.atlas = {
      id: 'atlas',
      root,
      hitProxy,
      materialsToHighlight: [mapMat, coverMat],
      boxPos: new THREE.Vector3(-0.92, 0.08, -0.34),
      boxRot: new THREE.Euler(0.02, 0.13, 0.03),
      tablePos: new THREE.Vector3(-2.45, 0, 0.05),
      tableRot: new THREE.Euler(0, 0.2, 0),
      inspectRot: new THREE.Euler(0.95, 0, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        leftPivot.rotation.z = (-Math.PI + 0.18) * (1 - p);
        rightPivot.rotation.z = (Math.PI - 0.18) * (1 - p);
      },
    };
  }

  // ------------------------------------------------------------------
  // 03: ETHNIC IDENTITY CARDS (Substantial 8-card layered stack + brass clip)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.48, 0.56);

    const cardMeshes: THREE.Mesh[] = [];
    const palette = [0xc06c28, 0x2f5d42, 0x8b2635, 0x3b6d8c, 0x9c7834, 0x6c492c, 0xa53d3d, 0x4c5866];
    const mainCardMat = new THREE.MeshStandardMaterial({
      map: craftsTex,
      roughness: 0.42,
      metalness: 0.05,
    });
    const paperEdgeMat = new THREE.MeshStandardMaterial({
      map: paperEdgeTex,
      roughness: 0.85,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.22,
      metalness: 0.92,
    });

    for (let i = 0; i < 8; i++) {
      const topMat =
        i === 7
          ? mainCardMat
          : new THREE.MeshStandardMaterial({
              color: palette[i],
              roughness: 0.48,
              metalness: 0.08,
            });
      const cardGeo = new THREE.BoxGeometry(0.32, 0.013, 0.44);
      const card = new THREE.Mesh(cardGeo, [
        paperEdgeMat,
        paperEdgeMat,
        topMat,
        paperEdgeMat,
        paperEdgeMat,
        paperEdgeMat,
      ]);
      card.position.set((i % 2 === 0 ? -1 : 1) * 0.008, 0.01 + i * 0.014, 0);
      card.rotation.y = (i - 3.5) * 0.045;
      root.add(card);
      cardMeshes.push(card);
    }

    const clip = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.009, 10, 22), brassMat);
    clip.position.set(0.12, 0.125, -0.18);
    clip.rotation.x = Math.PI / 2;
    root.add(clip);

    const hitProxy = makeHitProxy('identity_cards', 0.42, 0.24, 0.5);
    root.add(hitProxy);
    enableShadows(root);

    entries.identity_cards = {
      id: 'identity_cards',
      root,
      hitProxy,
      materialsToHighlight: [mainCardMat, brassMat],
      boxPos: new THREE.Vector3(0.86, 0.08, 0.14),
      boxRot: new THREE.Euler(0, 0.25, 0.02),
      tablePos: new THREE.Vector3(-2.35, 0, 1.0),
      tableRot: new THREE.Euler(0, 0.45, 0),
      inspectRot: new THREE.Euler(0.95, 0.1, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        cardMeshes.forEach((c, idx) => {
          const offset = idx - 3.5;
          c.position.x = offset * 0.056 * p + (idx % 2 === 0 ? -1 : 1) * 0.008 * (1 - p);
          c.rotation.y = offset * (0.045 + 0.14 * p);
        });
        clip.visible = p < 0.35;
      },
    };
  }

  // ------------------------------------------------------------------
  // 04: HISTORICAL MIGRATION SCROLL (Thick spiral-layered scroll + dowels + silk ribbon)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.38, 0.68);

    const parchmentMat = new THREE.MeshStandardMaterial({
      color: 0xe4cfa5,
      roughness: 0.78,
      metalness: 0.02,
    });
    const innerLayerMat = new THREE.MeshStandardMaterial({
      color: 0xc2a87a,
      roughness: 0.85,
      metalness: 0.02,
    });
    const rodMat = new THREE.MeshStandardMaterial({
      color: 0x4b2a14,
      roughness: 0.44,
      metalness: 0.1,
    });
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0x8b2635,
      roughness: 0.5,
      metalness: 0.08,
    });

    const rollAssembly = new THREE.Group();
    rollAssembly.position.y = 0.088;
    root.add(rollAssembly);

    const rollBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.52, 26),
      parchmentMat
    );
    rollBody.rotation.x = Math.PI / 2;
    rollAssembly.add(rollBody);

    // Concentric visible rolled parchment layers at both ends
    [-0.261, 0.261].forEach((zEnd) => {
      [0.068, 0.048, 0.03].forEach((rad, rIdx) => {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(rad - 0.008, rad, 24),
          rIdx % 2 === 0 ? innerLayerMat : parchmentMat
        );
        ring.position.set(0, 0, zEnd);
        if (zEnd < 0) ring.rotation.y = Math.PI;
        rollAssembly.add(ring);
      });
    });

    // Turned wooden end knobs + rod
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.62, 16), rodMat);
    rod.rotation.x = Math.PI / 2;
    rollAssembly.add(rod);

    [-0.31, 0.31].forEach((zCap) => {
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), rodMat);
      knob.position.set(0, 0, zCap);
      rollAssembly.add(knob);
    });

    // Fabric ribbon + bow knot
    const ribbonBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.055, 24),
      ribbonMat
    );
    ribbonBand.rotation.x = Math.PI / 2;
    ribbonBand.position.y = 0.088;
    root.add(ribbonBand);

    const bowLoopL = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.009, 8, 16), ribbonMat);
    bowLoopL.position.set(-0.028, 0.175, 0);
    bowLoopL.rotation.z = 0.45;
    root.add(bowLoopL);

    const bowLoopR = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.009, 8, 16), ribbonMat);
    bowLoopR.position.set(0.028, 0.175, 0);
    bowLoopR.rotation.z = -0.45;
    root.add(bowLoopR);

    const unrolledSheet = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.012, 0.46),
      new THREE.MeshStandardMaterial({ map: atlasTex, roughness: 0.78 })
    );
    unrolledSheet.position.y = 0.024;
    unrolledSheet.scale.x = 0.05;
    unrolledSheet.visible = false;
    root.add(unrolledSheet);

    const hitProxy = makeHitProxy('migration_map', 0.3, 0.24, 0.64);
    root.add(hitProxy);
    enableShadows(root);

    entries.migration_map = {
      id: 'migration_map',
      root,
      hitProxy,
      materialsToHighlight: [parchmentMat, ribbonMat],
      boxPos: new THREE.Vector3(-0.36, 0.08, 0.34),
      boxRot: new THREE.Euler(0, -0.32, 0),
      tablePos: new THREE.Vector3(-1.45, 0, 1.48),
      tableRot: new THREE.Euler(0, 0.12, 0),
      inspectRot: new THREE.Euler(0.95, 0, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        ribbonBand.visible = p < 0.42;
        bowLoopL.visible = p < 0.42;
        bowLoopR.visible = p < 0.42;
        unrolledSheet.visible = p > 0.08;
        unrolledSheet.scale.x = 0.05 + p * 0.95;
        rollAssembly.position.x = -p * 0.28;
        rollAssembly.scale.set(1 - p * 0.45, 1 - p * 0.45, 1);
      },
    };
  }

  // ------------------------------------------------------------------
  // 05: MINI LANGUAGE BOOKLET (Thick hardcover book + spine ridges + page strata + ribbon)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.54, 0.66);

    const coverMat = new THREE.MeshStandardMaterial({
      map: bookCoverTex,
      roughness: 0.48,
      metalness: 0.16,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      color: 0x133528,
      roughness: 0.46,
      metalness: 0.2,
    });
    const pageEdgeMat = new THREE.MeshStandardMaterial({
      map: paperEdgeTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4aa53,
      roughness: 0.24,
      metalness: 0.9,
    });
    const bookmarkMat = new THREE.MeshStandardMaterial({
      color: 0x8b2635,
      roughness: 0.6,
    });

    const backBoard = new THREE.Mesh(makeRoundedSlab(0.4, 0.018, 0.52, 0.004), spineMat);
    backBoard.position.y = 0.01;
    root.add(backBoard);

    const pageBlock = new THREE.Mesh(new THREE.BoxGeometry(0.365, 0.082, 0.485), pageEdgeMat);
    pageBlock.position.set(0.012, 0.058, 0);
    root.add(pageBlock);

    // Rounded spine + 4 raised gold-edged spine bands
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.522, 16, 1, false, Math.PI / 2, Math.PI), spineMat);
    spine.rotation.x = Math.PI / 2;
    spine.position.set(-0.186, 0.058, 0);
    root.add(spine);

    [-0.17, -0.06, 0.06, 0.17].forEach((zBand) => {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.116, 0.014), brassMat);
      band.position.set(-0.195, 0.058, zBand);
      root.add(band);
    });

    // Protruding bookmark ribbon
    const ribbonTail = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.004, 0.11), bookmarkMat);
    ribbonTail.position.set(0.04, 0.03, 0.27);
    ribbonTail.rotation.y = 0.14;
    root.add(ribbonTail);

    const frontPivot = new THREE.Group();
    frontPivot.position.set(-0.185, 0.105, 0);
    const frontGeo = makeRoundedSlab(0.4, 0.018, 0.52, 0.004);
    frontGeo.translate(0.2, 0, 0);
    const frontBoard = new THREE.Mesh(frontGeo, coverMat);
    frontPivot.add(frontBoard);
    root.add(frontPivot);

    const hitProxy = makeHitProxy('language_book', 0.46, 0.24, 0.58);
    root.add(hitProxy);
    enableShadows(root);

    entries.language_book = {
      id: 'language_book',
      root,
      hitProxy,
      materialsToHighlight: [coverMat, spineMat],
      boxPos: new THREE.Vector3(-0.34, 0.08, -0.34),
      boxRot: new THREE.Euler(0.03, -0.1, 0),
      tablePos: new THREE.Vector3(-0.48, 0, 1.52),
      tableRot: new THREE.Euler(0, -0.1, 0),
      inspectRot: new THREE.Euler(0.95, 0.12, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        frontPivot.rotation.z = p * 2.45;
      },
    };
  }

  // ------------------------------------------------------------------
  // 06: RELIGIOUS POSTCARDS (Thick bundle of 6 real-photo postcards tied with twine)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.54, 0.42);

    const card1Mat = new THREE.MeshStandardMaterial({ map: mosqueTex, roughness: 0.42, metalness: 0.04 });
    const card2Mat = new THREE.MeshStandardMaterial({ map: cathedralTex, roughness: 0.42, metalness: 0.04 });
    const card3Mat = new THREE.MeshStandardMaterial({ map: aryaTex, roughness: 0.42, metalness: 0.04 });
    const edgeMat = new THREE.MeshStandardMaterial({ map: paperEdgeTex, roughness: 0.85 });
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xe6d5b2, roughness: 0.65 });

    const mats = [card2Mat, card3Mat, card1Mat, card2Mat, card3Mat, card1Mat];
    const cards: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const geo = new THREE.BoxGeometry(0.42, 0.012, 0.29);
      const m = new THREE.Mesh(geo, [edgeMat, edgeMat, mats[i], edgeMat, edgeMat, edgeMat]);
      m.position.set((i - 2.5) * 0.008, 0.01 + i * 0.013, 0);
      m.rotation.y = (i - 2.5) * 0.04;
      root.add(m);
      cards.push(m);
    }

    const tieV = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.088, 0.305), ribbonMat);
    tieV.position.y = 0.046;
    root.add(tieV);
    const tieH = new THREE.Mesh(new THREE.BoxGeometry(0.435, 0.088, 0.032), ribbonMat);
    tieH.position.y = 0.046;
    root.add(tieH);

    const hitProxy = makeHitProxy('postcards', 0.48, 0.2, 0.38);
    root.add(hitProxy);
    enableShadows(root);

    entries.postcards = {
      id: 'postcards',
      root,
      hitProxy,
      materialsToHighlight: [card1Mat, card2Mat, card3Mat],
      boxPos: new THREE.Vector3(0.24, 0.08, 0.18),
      boxRot: new THREE.Euler(0.04, 0.16, -0.02),
      tablePos: new THREE.Vector3(0.5, 0, 1.5),
      tableRot: new THREE.Euler(0, 0.18, 0),
      inspectRot: new THREE.Euler(0.92, -0.08, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        cards.forEach((c, i) => {
          const offset = i - 2.5;
          c.position.x = offset * (0.008 + 0.048 * p);
          c.rotation.y = offset * (0.04 + 0.12 * p);
        });
        tieV.visible = p < 0.3;
        tieH.visible = p < 0.3;
      },
    };
  }

  // ------------------------------------------------------------------
  // 07: FESTIVAL INVITATIONS (Layered colorful tickets + gold-trim decorative envelopes)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.5, 0.42);

    const frontMat = new THREE.MeshStandardMaterial({
      map: festivalTex,
      roughness: 0.4,
      metalness: 0.12,
    });
    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4aa53,
      roughness: 0.25,
      metalness: 0.88,
    });
    const ticketColors = [0xc93b6e, 0x256047, 0xb87614, 0x8b2635, 0x295978];
    const tickets: THREE.Mesh[] = [];

    for (let i = 0; i < 6; i++) {
      const topMat =
        i === 5
          ? frontMat
          : new THREE.MeshStandardMaterial({
              color: ticketColors[i % ticketColors.length],
              roughness: 0.46,
              metalness: 0.14,
            });
      const t = new THREE.Mesh(makeRoundedSlab(0.28, 0.011, 0.38, 0.003), topMat);
      t.position.set((i - 2.5) * 0.022, 0.01 + i * 0.012, 0);
      t.rotation.y = (i - 2.5) * 0.095;
      root.add(t);
      tickets.push(t);
    }

    const goldBand = new THREE.Mesh(new THREE.BoxGeometry(0.285, 0.006, 0.04), goldTrimMat);
    goldBand.position.set(0.055, 0.078, 0.11);
    goldBand.rotation.y = 0.24;
    root.add(goldBand);

    const hitProxy = makeHitProxy('festivals', 0.44, 0.2, 0.44);
    root.add(hitProxy);
    enableShadows(root);

    entries.festivals = {
      id: 'festivals',
      root,
      hitProxy,
      materialsToHighlight: [frontMat],
      boxPos: new THREE.Vector3(0.26, 0.08, 0.56),
      boxRot: new THREE.Euler(-0.06, -0.14, 0.02),
      tablePos: new THREE.Vector3(1.5, 0, 1.42),
      tableRot: new THREE.Euler(0, -0.25, 0),
      inspectRot: new THREE.Euler(0.95, 0.06, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        tickets.forEach((t, idx) => {
          t.position.x = (idx - 2.5) * (0.022 + 0.055 * p);
          t.rotation.y = (idx - 2.5) * (0.095 + 0.13 * p);
        });
        goldBand.visible = p < 0.35;
      },
    };
  }

  // ------------------------------------------------------------------
  // 08: NATIONAL CUISINE RECIPE HOLDER (Substantial wooden box + 7 tabbed recipe cards)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.54, 0.4);

    const woodMat = new THREE.MeshStandardMaterial({
      map: woodCrateTex,
      roughness: 0.54,
      metalness: 0.05,
    });
    const foodMat = new THREE.MeshStandardMaterial({
      map: cuisineTex,
      roughness: 0.42,
      metalness: 0.04,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.25,
      metalness: 0.9,
    });

    // Hollow-look wooden caddy: bottom + 4 walls
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.3), woodMat);
    base.position.y = 0.013;
    root.add(base);

    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.024), woodMat);
    frontWall.position.set(0, 0.055, 0.138);
    root.add(frontWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.024), woodMat);
    backWall.position.set(0, 0.075, -0.138);
    root.add(backWall);

    [-0.218, 0.218].forEach((xW) => {
      const sideW = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.11, 0.27), woodMat);
      sideW.position.set(xW, 0.065, 0);
      root.add(sideW);
    });

    const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.01), brassMat);
    plaque.position.set(0, 0.055, 0.153);
    root.add(plaque);

    // 7 standing recipe cards inside caddy
    const cards: THREE.Mesh[] = [];
    const tabColors = [0xf4e8cf, 0xf2dfc0, 0xeed5b1, 0xf7ecd7, 0xead4b4, 0xf6ebd4, 0xffffff];
    for (let i = 0; i < 7; i++) {
      const mat =
        i === 6
          ? foodMat
          : new THREE.MeshStandardMaterial({ color: tabColors[i], roughness: 0.7 });
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.2, 0.012), mat);
      c.position.set(0, 0.135, -0.09 + i * 0.032);
      c.rotation.x = -0.14 + i * 0.02;
      root.add(c);
      cards.push(c);
    }

    const hitProxy = makeHitProxy('recipes', 0.5, 0.28, 0.36);
    root.add(hitProxy);
    enableShadows(root);

    entries.recipes = {
      id: 'recipes',
      root,
      hitProxy,
      materialsToHighlight: [woodMat, foodMat],
      boxPos: new THREE.Vector3(0.28, 0.08, -0.42),
      boxRot: new THREE.Euler(0, 0.08, 0),
      tablePos: new THREE.Vector3(2.35, 0, 0.96),
      tableRot: new THREE.Euler(0, -0.45, 0),
      inspectRot: new THREE.Euler(0.35, -0.25, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        cards.forEach((c, i) => {
          c.position.y = 0.135 + p * (0.04 + i * 0.014);
          c.position.z = -0.09 + i * 0.032 + p * 0.04;
        });
      },
    };
  }

  // ------------------------------------------------------------------
  // 09: SURINAME DOLLAR SOUVENIR (Velvet-lined walnut tray + curved note + 5 metallic coins)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.56, 0.4);

    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x452815,
      roughness: 0.48,
      metalness: 0.08,
    });
    const velvetMat = new THREE.MeshStandardMaterial({
      color: 0x163223,
      roughness: 0.92,
      metalness: 0.02,
    });
    const noteMat = new THREE.MeshStandardMaterial({
      map: banknoteTex,
      roughness: 0.5,
      metalness: 0.1,
    });
    const goldCoinMat = new THREE.MeshStandardMaterial({
      color: 0xd9ad49,
      roughness: 0.18,
      metalness: 0.94,
    });
    const bronzeCoinMat = new THREE.MeshStandardMaterial({
      color: 0xb8733a,
      roughness: 0.24,
      metalness: 0.9,
    });
    const silverCoinMat = new THREE.MeshStandardMaterial({
      color: 0xc8d0d6,
      roughness: 0.2,
      metalness: 0.92,
    });

    const trayFrame = new THREE.Mesh(makeRoundedSlab(0.5, 0.032, 0.34, 0.005), walnutMat);
    trayFrame.position.y = 0.016;
    root.add(trayFrame);

    const velvetBed = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.01, 0.29), velvetMat);
    velvetBed.position.y = 0.032;
    root.add(velvetBed);

    const banknote = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.009, 0.2), noteMat);
    banknote.position.set(0, 0.044, -0.035);
    banknote.rotation.z = 0.02;
    root.add(banknote);

    const coins: THREE.Mesh[] = [];
    const coinDefs = [
      { x: -0.15, z: 0.095, r: 0.034, h: 0.011, mat: goldCoinMat },
      { x: -0.075, z: 0.095, r: 0.03, h: 0.01, mat: silverCoinMat },
      { x: 0, z: 0.095, r: 0.028, h: 0.01, mat: bronzeCoinMat },
      { x: 0.075, z: 0.095, r: 0.032, h: 0.011, mat: goldCoinMat },
      { x: 0.15, z: 0.095, r: 0.026, h: 0.009, mat: silverCoinMat },
    ];
    coinDefs.forEach((cd) => {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(cd.r, cd.r, cd.h, 24), cd.mat);
      c.position.set(cd.x, 0.042, cd.z);
      root.add(c);
      coins.push(c);
    });

    const hitProxy = makeHitProxy('currency', 0.54, 0.2, 0.38);
    root.add(hitProxy);
    enableShadows(root);

    entries.currency = {
      id: 'currency',
      root,
      hitProxy,
      materialsToHighlight: [noteMat, goldCoinMat],
      boxPos: new THREE.Vector3(0.86, 0.08, 0.56),
      boxRot: new THREE.Euler(-0.05, -0.12, 0),
      tablePos: new THREE.Vector3(2.45, 0, 0.0),
      tableRot: new THREE.Euler(0, -0.25, 0),
      inspectRot: new THREE.Euler(0.95, -0.08, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        banknote.position.y = 0.044 + p * 0.036;
        coins.forEach((c, i) => {
          c.position.y = 0.042 + p * (0.02 + (i % 2) * 0.01);
        });
      },
    };
  }

  // ------------------------------------------------------------------
  // 10: CONFIDENTIAL DOSSIER (Thick stuffed archival folder + loose sheets + photo + brass clasp)
  // ------------------------------------------------------------------
  {
    const root = new THREE.Group();
    addLocalContactShadow(root, shadowTex, 0.56, 0.68);

    const folderCoverMat = new THREE.MeshStandardMaterial({
      map: dossierCoverTex,
      roughness: 0.7,
      metalness: 0.04,
    });
    const backFolderMat = new THREE.MeshStandardMaterial({
      color: 0xb69660,
      roughness: 0.74,
      metalness: 0.04,
    });
    const paperEdgeMat = new THREE.MeshStandardMaterial({
      map: paperEdgeTex,
      roughness: 0.88,
      metalness: 0.0,
    });
    const docSheetMat = new THREE.MeshStandardMaterial({
      color: 0xf7f1e3,
      roughness: 0.86,
      metalness: 0.0,
    });
    const brassFastenerMat = new THREE.MeshStandardMaterial({
      color: 0xc59b47,
      roughness: 0.22,
      metalness: 0.92,
    });

    const backBoard = new THREE.Mesh(makeRoundedSlab(0.46, 0.014, 0.58, 0.004), backFolderMat);
    backBoard.position.y = 0.009;
    root.add(backBoard);

    // Thick layered paper block + protruding loose research documents
    const sheetStack = new THREE.Mesh(
      new THREE.BoxGeometry(0.41, 0.068, 0.52),
      [paperEdgeMat, paperEdgeMat, docSheetMat, paperEdgeMat, paperEdgeMat, paperEdgeMat]
    );
    sheetStack.position.set(0.01, 0.052, 0);
    root.add(sheetStack);

    // Protruding angled sheet & red document tab
    const looseSheet = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.01, 0.5), docSheetMat);
    looseSheet.position.set(0.035, 0.072, -0.025);
    looseSheet.rotation.y = -0.06;
    root.add(looseSheet);

    const redTab = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.014, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x9e1c24, roughness: 0.6 })
    );
    redTab.position.set(0.22, 0.064, -0.14);
    root.add(redTab);

    const frontPivot = new THREE.Group();
    frontPivot.position.set(-0.225, 0.092, 0);
    const frontGeo = makeRoundedSlab(0.46, 0.014, 0.58, 0.004);
    frontGeo.translate(0.23, 0, 0);
    const frontBoard = new THREE.Mesh(frontGeo, folderCoverMat);
    frontPivot.add(frontBoard);

    const fastener = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.02, 14),
      brassFastenerMat
    );
    fastener.position.set(0.045, 0.008, -0.2);
    frontPivot.add(fastener);
    root.add(frontPivot);

    const hitProxy = makeHitProxy('dossier', 0.52, 0.24, 0.64);
    root.add(hitProxy);
    enableShadows(root);

    entries.dossier = {
      id: 'dossier',
      root,
      hitProxy,
      materialsToHighlight: [folderCoverMat, brassFastenerMat],
      boxPos: new THREE.Vector3(0.88, 0.08, -0.34),
      boxRot: new THREE.Euler(0, -0.14, -0.02),
      tablePos: new THREE.Vector3(2.3, 0, -0.98),
      tableRot: new THREE.Euler(0, -0.35, 0),
      inspectRot: new THREE.Euler(0.95, -0.1, 0),
      openProgress: 0,
      updateOpenState: (p) => {
        frontPivot.rotation.z = p * 2.25;
      },
    };
  }

  return entries;
}
