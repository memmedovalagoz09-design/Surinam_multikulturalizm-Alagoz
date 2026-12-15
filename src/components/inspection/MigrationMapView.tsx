import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Crosshair,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-50m.json';
import { MIGRATION_ERAS, type MigrationEra } from '../../data/surinameData';
import { soundEngine } from '../../audio/soundEngine';

const CATEGORY_COLORS: Record<MigrationEra['category'], string> = {
  indigenous: '#2f5d42',
  colonial: '#6b4c8c',
  forced: '#9e1c24',
  indentured: '#c06c28',
  voluntary: '#246082',
  political: '#7d5a2b',
};

const MAP_WIDTH = 860;
const MAP_HEIGHT = 450;

function toSmoothSvgPath(pts: [number, number][]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  if (pts.length === 2) {
    const [x0, y0] = pts[0];
    const [x1, y1] = pts[1];
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2 - Math.min(48, Math.hypot(x1 - x0, y1 - y0) * 0.16);
    return `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }

  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export function MigrationMapView() {
  const [eraIdx, setEraIdx] = useState(0);
  const [showAllRoutes, setShowAllRoutes] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });

  const era = MIGRATION_ERAS[eraIdx];

  const selectEra = (next: number) => {
    soundEngine.playRibbonOpen();
    setEraIdx(next);
  };

  // Precompute Natural Earth 1:50m countries, borders, graticule & projection once
  const geoData = useMemo(() => {
    const topo = countriesAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
      land?: GeometryCollection;
    }>;

    const allCountries = feature(topo, topo.objects.countries);
    const habitableCountries = {
      ...allCountries,
      features: allCountries.features.filter((f) => String(f.id) !== '010'),
    };

    const projection = geoNaturalEarth1().fitExtent(
      [
        [18, 18],
        [MAP_WIDTH - 18, MAP_HEIGHT - 22],
      ],
      habitableCountries
    );

    const pathGen = geoPath(projection);
    const graticulePath = pathGen(geoGraticule10()) || '';
    const spherePath = pathGen({ type: 'Sphere' }) || '';

    const bordersMesh = mesh(topo, topo.objects.countries, (a, b) => a !== b);
    const bordersPath = pathGen(bordersMesh) || '';

    const countryPaths = habitableCountries.features.map((f) => ({
      id: String(f.id || ''),
      name: String(f.properties?.name || ''),
      d: pathGen(f) || '',
      isSuriname: String(f.id) === '740',
    }));

    const surinamePoint = projection([-55.2, 5.85]) || [265, 225];

    const continentLabels: { label: string; coords: [number, number]; isOcean?: boolean }[] = [
      { label: 'ATLANTİK OKEANI', coords: [-34, 24], isOcean: true },
      { label: 'HİND OKEANI', coords: [74, -18], isOcean: true },
      { label: 'CƏNUBİ AMERİKA', coords: [-59, -15] },
      { label: 'AFRİKA', coords: [20, 9] },
      { label: 'AVROPA', coords: [15, 51] },
      { label: 'ASİYA', coords: [92, 36] },
    ];

    const projectedLabels = continentLabels
      .map((item) => {
        const pt = projection(item.coords);
        return pt ? { ...item, x: pt[0], y: pt[1] } : null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    return {
      projection,
      pathGen,
      graticulePath,
      spherePath,
      bordersPath,
      countryPaths,
      surinamePoint,
      projectedLabels,
    };
  }, []);

  // Precompute SVG route paths & area highlights for all 8 eras
  const projectedEras = useMemo(() => {
    const { projection, pathGen } = geoData;

    return MIGRATION_ERAS.map((item, idx) => {
      let regionPath = '';
      if (item.isAreaRegion && item.regionPolygonLatLon) {
        regionPath =
          pathGen({
            type: 'Polygon',
            coordinates: [item.regionPolygonLatLon],
          }) || '';
      }

      const routeCoords: [number, number][] = [
        item.originLatLon,
        ...(item.waypoints || []),
        item.destLatLon,
      ];
      const projectedPts = routeCoords
        .map((c) => projection(c))
        .filter((p): p is [number, number] => p !== null);

      const primaryPath = item.isAreaRegion ? '' : toSmoothSvgPath(projectedPts);
      const originPt = projection(item.originLatLon);
      const destPt = projection(item.destLatLon);

      let secondaryPath = '';
      let secondaryOriginPt: [number, number] | null = null;
      if (item.secondaryRoute) {
        const secCoords: [number, number][] = [
          item.secondaryRoute.originLatLon,
          ...(item.secondaryRoute.waypoints || []),
          item.secondaryRoute.destLatLon,
        ];
        const secPts = secCoords
          .map((c) => projection(c))
          .filter((p): p is [number, number] => p !== null);
        secondaryPath = toSmoothSvgPath(secPts);
        secondaryOriginPt = projection(item.secondaryRoute.originLatLon);
      }

      return {
        idx,
        item,
        regionPath,
        primaryPath,
        originPt,
        destPt,
        secondaryPath,
        secondaryOriginPt,
      };
    });
  }, [geoData]);

  const handleZoom = (delta: number) => {
    soundEngine.playClick();
    setZoom((prev) => {
      const next = Math.max(1, Math.min(3.4, +(prev + delta).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const resetView = () => {
    soundEngine.playClick();
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const focusSuriname = () => {
    soundEngine.playClick();
    const [sx, sy] = geoData.surinamePoint;
    const targetZoom = 2.6;
    const cx = MAP_WIDTH / 2;
    const cy = MAP_HEIGHT / 2;
    setZoom(targetZoom);
    setPan({
      x: (cx - sx) * 0.9,
      y: (cy - sy) * 0.9,
    });
  };

  const activeProjected = projectedEras[eraIdx];

  return (
    <div className="space-y-4">
      {/* Legend & Map Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-[#dfd4be]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#9e1c24]" /> Məcburi köç (Qul ticarəti)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#6b4c8c]" /> Müstəmləkə məskunlaşması
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#c06c28]" /> Müqaviləli əmək
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#246082]" /> Könüllü / Siyasi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#2f5d42]" /> Yerli regional zona
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowAllRoutes((v) => !v);
            }}
            className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              showAllRoutes
                ? 'border-[#c59b47] bg-[#2a3b2e] text-[#f8ecd2]'
                : 'border-[#3a5243] bg-[#16271d] text-[#cbbda6]'
            }`}
          >
            {showAllRoutes ? 'Bütün xətlər: Açıq' : 'Yalnız seçili dövr'}
          </button>
          <button
            type="button"
            onClick={focusSuriname}
            className="flex items-center gap-1 rounded-md border border-[#3a5243] bg-[#16271d] px-2 py-1 text-[11px] text-[#efe5d4] hover:border-[#c59b47]"
            title="Surinam üzərinə yaxınlaşdır"
          >
            <Crosshair className="h-3.5 w-3.5" />
            <span>Surinam</span>
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.45)}
            className="rounded-md border border-[#3a5243] bg-[#16271d] p-1.5 text-[#efe5d4] hover:border-[#c59b47]"
            title="Yaxınlaşdır"
            aria-label="Xəritəni yaxınlaşdır"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(-0.45)}
            className="rounded-md border border-[#3a5243] bg-[#16271d] p-1.5 text-[#efe5d4] hover:border-[#c59b47]"
            title="Uzaqlaşdır"
            aria-label="Xəritəni uzaqlaşdır"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="rounded-md border border-[#3a5243] bg-[#16271d] p-1.5 text-[#efe5d4] hover:border-[#c59b47]"
            title="İlkin görünüş"
            aria-label="Xəritə görünüşünü sıfırla"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Real Natural Earth 1:50m Cartographic Parchment World Map */}
      <div
        className="relative overflow-hidden rounded-lg border-2 border-[#7c6540] bg-[#e9dcc0] shadow-inner select-none cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          setDragging(true);
          setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          const limitX = (zoom - 1) * 260 + 80;
          const limitY = (zoom - 1) * 140 + 50;
          setPan({
            x: Math.max(-limitX, Math.min(limitX, e.clientX - dragOrigin.x)),
            y: Math.max(-limitY, Math.min(limitY, e.clientY - dragOrigin.y)),
          });
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        <div
          className="transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="w-full h-auto block"
            role="img"
            aria-label="Natural Earth coğrafi konturları üzərində Surinam tarixi miqrasiya xəritəsi"
          >
            <defs>
              <radialGradient id="parchmentSea" cx="48%" cy="46%" r="65%">
                <stop offset="0%" stopColor="#f3e9cf" />
                <stop offset="70%" stopColor="#e8d8b6" />
                <stop offset="100%" stopColor="#d7c297" />
              </radialGradient>
              <pattern
                id="indigenousHatch"
                width="8"
                height="8"
                patternTransform="rotate(45 0 0)"
                patternUnits="userSpaceOnUse"
              >
                <line x1="0" y1="0" x2="0" y2="8" stroke="#2f5d42" strokeWidth="2.2" strokeOpacity="0.45" />
              </pattern>
              {(Object.keys(CATEGORY_COLORS) as MigrationEra['category'][]).map((cat) => (
                <marker
                  key={cat}
                  id={`arrow-${cat}`}
                  markerWidth="7"
                  markerHeight="7"
                  refX="5.5"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0,0.8 L6.8,3.5 L0,6.2 Z" fill={CATEGORY_COLORS[cat]} />
                </marker>
              ))}
            </defs>

            {/* Outer Parchment Frame & Ocean Sphere */}
            <rect x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} fill="#e5d5b1" />
            <path d={geoData.spherePath} fill="url(#parchmentSea)" stroke="#9a7f52" strokeWidth="1.2" />

            {/* Real Latitude / Longitude Graticule */}
            <path
              d={geoData.graticulePath}
              fill="none"
              stroke="#b79f72"
              strokeWidth="0.55"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            {/* Real Country Polygons (Natural Earth 1:50m) */}
            <g>
              {geoData.countryPaths.map((c) => (
                <path
                  key={c.id + c.name}
                  d={c.d}
                  fill={c.isSuriname ? '#245c3c' : '#cfb989'}
                  stroke={c.isSuriname ? '#fff4d4' : '#8d734a'}
                  strokeWidth={c.isSuriname ? '1.2' : '0.45'}
                />
              ))}
            </g>

            {/* Shared Country Borders */}
            <path
              d={geoData.bordersPath}
              fill="none"
              stroke="#856b43"
              strokeWidth="0.45"
              opacity="0.75"
            />

            {/* Subtle Ocean & Continent Cartographic Typography */}
            {geoData.projectedLabels.map((lbl) => (
              <text
                key={lbl.label}
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                fontSize={lbl.isOcean ? '8.5' : '9'}
                fontWeight={lbl.isOcean ? '500' : '700'}
                letterSpacing={lbl.isOcean ? '1.8' : '1.4'}
                fill={lbl.isOcean ? '#7d6947' : '#5f492c'}
                opacity={lbl.isOcean ? 0.72 : 0.62}
                style={{ fontFamily: 'Georgia, serif', pointerEvents: 'none' }}
              >
                {lbl.label}
              </text>
            ))}

            {/* Background Clickable Routes (when "Bütün xətlər" is enabled) */}
            {showAllRoutes &&
              projectedEras.map((pe) => {
                if (pe.idx === eraIdx || pe.item.isAreaRegion || !pe.primaryPath) return null;
                const color = CATEGORY_COLORS[pe.item.category];
                return (
                  <g
                    key={pe.item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      selectEra(pe.idx);
                    }}
                    className="cursor-pointer"
                    opacity="0.34"
                  >
                    <path
                      d={pe.primaryPath}
                      fill="none"
                      stroke={color}
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                    />
                    {pe.originPt && (
                      <circle cx={pe.originPt[0]} cy={pe.originPt[1]} r="4" fill={color} />
                    )}
                  </g>
                );
              })}

            {/* Active Regional Highlight Polygon (for Indigenous Guiana Shield or Coastal Suriname) */}
            {activeProjected.regionPath && (
              <g>
                <path
                  d={activeProjected.regionPath}
                  fill="url(#indigenousHatch)"
                  stroke={CATEGORY_COLORS[era.category]}
                  strokeWidth="2.2"
                  strokeDasharray="5 3"
                />
                <path
                  d={activeProjected.regionPath}
                  fill={CATEGORY_COLORS[era.category]}
                  fillOpacity="0.16"
                />
              </g>
            )}

            {/* Active Primary Animated Route */}
            {activeProjected.primaryPath && (
              <g>
                {/* Soft halo underneath */}
                <path
                  d={activeProjected.primaryPath}
                  fill="none"
                  stroke="#fff8e8"
                  strokeWidth="5"
                  opacity="0.55"
                  strokeLinecap="round"
                />
                <path
                  d={activeProjected.primaryPath}
                  fill="none"
                  stroke={CATEGORY_COLORS[era.category]}
                  strokeWidth="2.8"
                  strokeDasharray="8 5"
                  strokeLinecap="round"
                  markerEnd={`url(#arrow-${era.category})`}
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="26"
                    to="0"
                    dur="1.3s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            )}

            {/* Active Secondary Maritime / Historical Route */}
            {activeProjected.secondaryPath && (
              <g>
                <path
                  d={activeProjected.secondaryPath}
                  fill="none"
                  stroke={CATEGORY_COLORS[era.category]}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.82"
                  markerEnd={`url(#arrow-${era.category})`}
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="16"
                    to="0"
                    dur="1.6s"
                    repeatCount="indefinite"
                  />
                </path>
                {activeProjected.secondaryOriginPt && (
                  <circle
                    cx={activeProjected.secondaryOriginPt[0]}
                    cy={activeProjected.secondaryOriginPt[1]}
                    r="4.5"
                    fill={CATEGORY_COLORS[era.category]}
                    stroke="#fff9eb"
                    strokeWidth="1.4"
                  />
                )}
              </g>
            )}

            {/* Active Origin Point */}
            {!era.isAreaRegion && activeProjected.originPt && (
              <g>
                <circle
                  cx={activeProjected.originPt[0]}
                  cy={activeProjected.originPt[1]}
                  r="6"
                  fill={CATEGORY_COLORS[era.category]}
                  stroke="#fff9eb"
                  strokeWidth="1.8"
                />
              </g>
            )}

            {/* Paramaribo / Suriname Landmark Pin */}
            <g transform={`translate(${geoData.surinamePoint[0]}, ${geoData.surinamePoint[1]})`}>
              <circle r="6" fill="#245c3c" stroke="#f7e3a6" strokeWidth="2" />
              <circle r="2.2" fill="#f7e3a6" />
              <rect
                x="8"
                y="-9"
                width="64"
                height="16"
                rx="3"
                fill="#1d3929"
                fillOpacity="0.9"
                stroke="#c59b47"
                strokeWidth="0.7"
              />
              <text
                x="40"
                y="2"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fill="#f8ecd2"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                SURİNAM
              </text>
            </g>

            {/* Antique Compass Rose (bottom-left) */}
            <g transform="translate(52, 390)" opacity="0.78">
              <circle r="22" fill="#f2e6ca" fillOpacity="0.82" stroke="#7d643d" strokeWidth="1" />
              <circle r="17" fill="none" stroke="#9d8152" strokeWidth="0.6" strokeDasharray="2 2" />
              <path d="M0,-18 L4,-4 L18,0 L4,4 L0,18 L-4,4 L-18,0 L-4,-4 Z" fill="#8b2635" fillOpacity="0.85" />
              <path d="M0,-12 L2.2,-2.2 L12,0 L2.2,2.2 L0,12 L-2.2,2.2 L-12,0 L-2.2,-2.2 Z" fill="#e8d6ad" />
              <text x="0" y="-24" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4d381d">
                Ş
              </text>
            </g>
          </svg>
        </div>

        {/* Cartographic Status Caption Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#bfa77b] bg-[#e5d4ae] px-3 py-1.5 text-[11px] text-[#3d2d18]">
          <span className="font-semibold">
            {era.isAreaRegion ? 'Ərazi: ' : 'Marşrut: '}
            {era.originNameAz} {!era.isAreaRegion && era.id !== 'independence_modern' ? '→ Surinam' : ''}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#664e2e]">
            <Compass className="h-3 w-3" />
            Natural Earth 1:50m · Sürüşdür / Yaxınlaşdır
          </span>
        </div>
      </div>

      {/* Explicit Scholarly Map Methodology Note */}
      <div className="rounded-md border border-[#52432c] bg-[#221c14] px-3.5 py-2 text-[11.5px] leading-relaxed text-[#dfd1b4]">
        {era.routeTypeNoteAz}
      </div>

      {/* Chronological Timeline Scrubber */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {MIGRATION_ERAS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectEra(idx)}
            className={`shrink-0 rounded-md border px-3 py-1.5 text-xs font-mono transition-colors ${
              idx === eraIdx
                ? 'border-[#c59b47] bg-[#c59b47] text-[#141a14] font-bold'
                : 'border-[#33493a] bg-[#16271d] text-[#dcd0ba] hover:border-[#c59b47]'
            }`}
          >
            {item.periodLabel}
          </button>
        ))}
      </div>

      {/* Era Detail Card */}
      <div className="rounded-lg border border-[#c7b38e] bg-[#fbf5e8] p-5 text-[#241b13]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfd0b1] pb-3">
          <div>
            <div className="text-xs font-mono font-semibold" style={{ color: CATEGORY_COLORS[era.category] }}>
              {era.periodLabel} · {era.categoryLabelAz}
            </div>
            <h4 className="mt-0.5 font-serif text-2xl font-bold text-[#1e3b2b]">{era.titleAz}</h4>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => selectEra((eraIdx - 1 + MIGRATION_ERAS.length) % MIGRATION_ERAS.length)}
              className="rounded border border-[#bfa882] p-1.5 hover:bg-[#eee2c9]"
              aria-label="Əvvəlki dövr"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => selectEra((eraIdx + 1) % MIGRATION_ERAS.length)}
              className="rounded border border-[#bfa882] p-1.5 hover:bg-[#eee2c9]"
              aria-label="Növbəti dövr"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-3 text-[15px] font-medium text-[#2d2218]">{era.summaryAz}</p>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#3c2f21]">{era.historicalDetailAz}</p>

        {era.secondaryRoute && (
          <div className="mt-2.5 text-xs font-medium text-[#5e482c]">
            <span className="font-bold">Əlavə tarixi xətt: </span>
            {era.secondaryRoute.labelAz}
          </div>
        )}

        <div className="mt-4 rounded-md border border-[#d6c29d] bg-[#f3ead5] p-3 text-xs text-[#3b2c1c]">
          <span className="font-bold text-[#8b2635]">Tarixi qeyd: </span>
          {era.statNoteAz}
        </div>
      </div>
    </div>
  );
}
