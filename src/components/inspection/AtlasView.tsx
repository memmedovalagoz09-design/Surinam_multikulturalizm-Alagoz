import { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, MapPin } from 'lucide-react';
import { ASSET_IMAGES, ATLAS_CONTENT, type MapMarker } from '../../data/surinameData';
import { soundEngine } from '../../audio/soundEngine';

export function AtlasView() {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [activeMarker, setActiveMarker] = useState<MapMarker>(ATLAS_CONTENT.markers[0]);
  const [tab, setTab] = useState<'map' | 'demographics'>('map');

  const handleZoom = (delta: number) => {
    soundEngine.playClick();
    setZoom((prev) => Math.max(1, Math.min(2.4, +(prev + delta).toFixed(2))));
  };

  const resetView = () => {
    soundEngine.playClick();
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-[#16271d] p-1 border border-[#2c4234]">
          <button
            type="button"
            onClick={() => {
              soundEngine.playMapUnfold();
              setTab('map');
            }}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === 'map'
                ? 'bg-[#c59b47] text-[#141a14]'
                : 'text-[#d9ceb9] hover:text-white'
            }`}
          >
            Atlas Xəritəsi
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playPaperRustle();
              setTab('demographics');
            }}
            className={`px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === 'demographics'
                ? 'bg-[#c59b47] text-[#141a14]'
                : 'text-[#d9ceb9] hover:text-white'
            }`}
          >
            Demoqrafiya və Tarixi Dinamika
          </button>
        </div>

        {tab === 'map' && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleZoom(0.35)}
              className="flex items-center gap-1 rounded-md border border-[#3a5243] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#efe5d4] hover:border-[#c59b47]"
              title="Yaxınlaşdır"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>Yaxınlaşdır</span>
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.35)}
              className="flex items-center gap-1 rounded-md border border-[#3a5243] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#efe5d4] hover:border-[#c59b47]"
              title="Uzaqlaşdır"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="flex items-center gap-1 rounded-md border border-[#3a5243] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#efe5d4] hover:border-[#c59b47]"
              title="İlkin görünüş"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="rounded-lg border border-[#52432c] bg-[#221c14] px-4 py-3 text-xs leading-relaxed text-[#e6d7ba]">
        {ATLAS_CONTENT.mapDisclaimerAz}
      </div>

      {tab === 'map' ? (
        <div className="space-y-4">
          <div
            className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-lg border-2 border-[#7c6540] bg-[#dfd1b5] cursor-grab active:cursor-grabbing select-none"
            onPointerDown={(e) => {
              setDragging(true);
              setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
            }}
            onPointerMove={(e) => {
              if (!dragging) return;
              const limit = (zoom - 1) * 180 + 40;
              setPan({
                x: Math.max(-limit, Math.min(limit, e.clientX - dragStart.x)),
                y: Math.max(-limit, Math.min(limit, e.clientY - dragStart.y)),
              });
            }}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
          >
            <div
              className="relative h-full w-full transition-transform duration-100"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              <img
                src={ASSET_IMAGES.atlas}
                alt="Surinamın illüstrasiyalı coğrafi atlas xəritəsi"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                draggable={false}
              />

              {ATLAS_CONTENT.markers.map((marker) => {
                const isSelected = activeMarker.id === marker.id;
                const badgeColor =
                  marker.type === 'city'
                    ? 'bg-[#8b2635] border-[#f8ecd2]'
                    : marker.type === 'river'
                    ? 'bg-[#1e4d6b] border-[#f8ecd2]'
                    : 'bg-[#25593b] border-[#f8ecd2]';
                return (
                  <button
                    key={marker.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playClick();
                      setActiveMarker(marker);
                    }}
                    style={{ left: `${marker.xPct}%`, top: `${marker.yPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold text-white shadow-md transition-transform ${badgeColor} ${
                      isSelected ? 'scale-110 ring-2 ring-[#ecc81d] z-20' : 'hover:scale-105 z-10'
                    }`}
                  >
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="whitespace-nowrap">{marker.nameAz.split(' (')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-[#c7b38e] bg-[#fbf5e8] p-5 text-[#241b13]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#dfd0b1] pb-2.5">
              <h4 className="font-serif text-xl font-bold text-[#1e3b2b]">{activeMarker.nameAz}</h4>
              <span className="text-xs font-mono text-[#7c582b]">{activeMarker.shortNoteAz}</span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[#2d2218]">
              {activeMarker.detailAz}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-lg border border-[#c7b38e] bg-[#fbf5e8] p-5 text-[#241b13]">
            <h4 className="font-serif text-xl font-bold text-[#1e3b2b]">
              Etnik özünümüəyyənetmə bölgüsü (Rəsmi ABS Siyahıyaalması, 2012)
            </h4>
            <p className="mt-1 text-xs text-[#6a553c]">
              Qeyd: 2012-ci il siyahıyaalması Surinamda etnik tərkib üzrə son rəsmi tam siyahıyaalmadır (ümumi əhali: 541 638 nəfər). Bu rəqəmlər cari ilin əhalisi kimi təqdim edilmir.
            </p>

            <div className="mt-4 space-y-2.5">
              {ATLAS_CONTENT.census2012Breakdown.map((item) => (
                <div key={item.group} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{item.group}</span>
                    <span className="font-mono tabular-nums text-[#5b4731]">
                      {item.share.toFixed(1)}% · {item.count}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-sm bg-[#e6dac0]">
                    <div
                      className="h-full rounded-sm transition-all duration-500"
                      style={{
                        width: `${Math.max(2, item.share * 3.1)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#c7b38e] bg-[#fbf5e8] p-5 text-[#241b13]">
            <h4 className="font-serif text-xl font-bold text-[#1e3b2b]">
              Tarixi əhali dinamikası (1921 – 2024)
            </h4>
            <div className="mt-3 divide-y divide-[#e4d6b9]">
              {ATLAS_CONTENT.historicalPopulation.map((row) => (
                <div key={row.year} className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#8b2635]">
                      {row.year}
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#1f3b2b]">
                      {row.total}
                    </span>
                  </div>
                  <span className="text-xs text-[#5d4b37]">{row.noteAz}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-[#324739] bg-[#14231a] p-4 text-xs text-[#cbbda6]">
        <div className="font-semibold text-[#e6c982] mb-1.5">Akademik mənbələr</div>
        <ul className="list-disc pl-4 space-y-1">
          {ATLAS_CONTENT.sources.map((src, idx) => (
            <li key={idx}>{src}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
