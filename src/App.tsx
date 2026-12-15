import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  VolumeX,
  Trees,
  Maximize2,
  Minimize2,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  BookOpen,
} from 'lucide-react';
import { ARTIFACT_METAS } from './data/surinameData';
import { COMPLETE_BIBLIOGRAPHY } from './data/artifactsExtendedData';
import type { ArtifactId, ArtifactLocationState, RenderQuality } from './types/artifacts';
import { SurinameSceneController } from './scene/surinameScene';
import { soundEngine } from './audio/soundEngine';
import { InspectionModal } from './components/InspectionModal';
import { FinaleOverlay } from './components/FinaleOverlay';

const INITIAL_STATES: Record<ArtifactId, ArtifactLocationState> = {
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

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<SurinameSceneController | null>(null);

  const [sceneReady, setSceneReady] = useState(false);
  const [boxOpened, setBoxOpened] = useState(false);
  const [artifactStates, setArtifactStates] =
    useState<Record<ArtifactId, ArtifactLocationState>>(INITIAL_STATES);
  const [discoveredSet, setDiscoveredSet] = useState<Set<ArtifactId>>(() => new Set());
  const [inspectingId, setInspectingId] = useState<ArtifactId | null>(null);
  const [preInspectState, setPreInspectState] = useState<ArtifactLocationState>('inside_box');
  const [hoveredId, setHoveredId] = useState<ArtifactId | null>(null);
  const [hoveredBox, setHoveredBox] = useState(false);
  const [showFinaleCard, setShowFinaleCard] = useState(false);
  const [showBibQuick, setShowBibQuick] = useState(false);

  // Audio & viewport controls
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [ambientEnabled, setAmbientEnabled] = useState(false);
  const [volume, setVolume] = useState(0.72);
  const [quality, setQuality] = useState<RenderQuality>('high');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // Track latest artifactStates for ref callbacks inside Three.js event loop
  const statesRef = useRef(artifactStates);
  statesRef.current = artifactStates;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const controller = new SurinameSceneController(el, {
      onReady: () => setSceneReady(true),
      onBoxOpened: () => setBoxOpened(true),
      onHoverArtifact: (id, isBox) => {
        setHoveredId(id);
        setHoveredBox(isBox);
      },
      onSelectArtifact: (id) => {
        setPreInspectState(statesRef.current[id]);
        setInspectingId(id);
        setShowFinaleCard(false);
        setArtifactStates((prev) => ({ ...prev, [id]: 'inspecting' }));
      },
    });
    sceneRef.current = controller;

    return () => {
      controller.dispose();
      sceneRef.current = null;
    };
  }, []);

  const handlePlaceOnTable = useCallback(() => {
    if (!inspectingId || !sceneRef.current) return;
    const id = inspectingId;
    sceneRef.current.placeArtifactOnTable(id);
    setInspectingId(null);

    const nextStates = { ...statesRef.current, [id]: 'on_table' as ArtifactLocationState };
    setArtifactStates(nextStates);

    const nextDiscovered = new Set(discoveredSet);
    nextDiscovered.add(id);
    setDiscoveredSet(nextDiscovered);

    const isBoxCompletelyEmpty = Object.values(nextStates).every((s) => s === 'on_table');
    if (isBoxCompletelyEmpty && nextDiscovered.size === ARTIFACT_METAS.length) {
      setTimeout(() => {
        sceneRef.current?.triggerFinale();
        setShowFinaleCard(true);
      }, 650);
    }
  }, [inspectingId, discoveredSet]);

  const handleReturnToBox = useCallback(() => {
    if (!inspectingId || !sceneRef.current) return;
    const id = inspectingId;
    sceneRef.current.returnArtifactToBox(id);
    setInspectingId(null);
    setArtifactStates((prev) => ({ ...prev, [id]: 'inside_box' }));
  }, [inspectingId]);

  const handleCloseEscape = useCallback(() => {
    if (!inspectingId) return;
    if (preInspectState === 'on_table') {
      handlePlaceOnTable();
    } else {
      handleReturnToBox();
    }
  }, [inspectingId, preInspectState, handlePlaceOnTable, handleReturnToBox]);

  const toggleFullscreen = useCallback(() => {
    soundEngine.playClick();
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  const toggleMute = useCallback(() => {
    soundEngine.unlock();
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setSfxEnabled(next);
      if (!next) {
        setAmbientEnabled(false);
        soundEngine.setAmbientEnabled(false);
      }
      return next;
    });
  }, []);

  const handleRestart = useCallback(() => {
    setShowFinaleCard(false);
    setInspectingId(null);
    setBoxOpened(false);
    setDiscoveredSet(new Set());
    setArtifactStates(INITIAL_STATES);
    sceneRef.current?.resetSession();
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (key === 'm') {
        e.preventDefault();
        toggleMute();
      } else if (key === 'r') {
        e.preventDefault();
        soundEngine.playClick();
        sceneRef.current?.resetCamera();
      } else if (key === 'h') {
        e.preventDefault();
        setDockCollapsed((d) => !d);
      } else if (e.key === 'Escape') {
        if (showBibQuick) {
          setShowBibQuick(false);
        } else if (inspectingId) {
          handleCloseEscape();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleFullscreen, toggleMute, inspectingId, handleCloseEscape, showBibQuick]);

  const hoveredMeta = useMemo(
    () => ARTIFACT_METAS.find((m) => m.id === hoveredId) || null,
    [hoveredId]
  );

  const inspectingMeta = useMemo(
    () => ARTIFACT_METAS.find((m) => m.id === inspectingId) || null,
    [inspectingId]
  );

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#0b1610] select-none">
      {/* Dedicated WebGL Mount Container */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Genuine Asset Loading Screen */}
      {!sceneReady && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b1610] text-[#f5efe6]">
          <div className="font-serif text-3xl font-bold tracking-wide text-[#e7c97f]">
            SURINAME: THE UNBOXING
          </div>
          <div className="mt-2 font-serif italic text-[#cfc4ae]">
            Bir qutu. Bir ölkə. Min mədəniyyət.
          </div>
          <div className="mt-5 text-xs font-mono text-[#a69a82]">
            3D muzey mühiti hazırlanır...
          </div>
        </div>
      )}

      {/* OPENING SCENE: Single subtle instruction only */}
      {sceneReady && !boxOpened && (
        <div className="pointer-events-none fixed inset-x-0 bottom-12 z-20 flex flex-col items-center gap-3 px-4">
          <div
            className={`rounded-lg border px-5 py-2.5 text-sm font-medium tracking-wide transition-colors ${
              hoveredBox
                ? 'border-[#e7c97f] bg-[#16271d]/95 text-[#fff6e3]'
                : 'border-[#3a4f40] bg-[#0e1a13]/90 text-[#e6dac3]'
            }`}
          >
            Qutunu açmaq üçün üzərinə kliklə.
          </div>
        </div>
      )}

      {/* Discreet Top-Left Progress Counter (visible once box opens) */}
      {boxOpened && !inspectingId && (
        <div className="pointer-events-none fixed top-5 left-5 z-20 flex items-center gap-4">
          <div className="pointer-events-auto rounded-lg border border-[#3a4f40] bg-[#0e1a13]/92 px-4 py-2 text-sm font-medium text-[#f5efe6] shadow-md">
            <span className="text-[#c5b9a2]">Kəşf edildi: </span>
            <span className="font-mono font-bold tabular-nums text-[#e7c97f]">
              {discoveredSet.size}/10
            </span>
          </div>

          {discoveredSet.size === 10 && !showFinaleCard && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowFinaleCard(true);
              }}
              className="pointer-events-auto rounded-lg border border-[#c59b47] bg-[#1b3123]/95 px-4 py-2 text-xs font-semibold text-[#f8ecd2] hover:bg-[#24422f]"
            >
              Yekun Mesajı Göstər
            </button>
          )}
        </div>
      )}

      {/* Hover Artifact Azerbaijani Name Label */}
      {boxOpened && !inspectingId && hoveredMeta && (
        <div className="pointer-events-none fixed top-5 right-5 z-20 rounded-lg border border-[#c59b47]/70 bg-[#0e1a13]/95 px-4 py-2.5 shadow-lg">
          <div className="text-[11px] font-mono text-[#d9b664]">
            ARTEFAKT {hoveredMeta.code} · {artifactStates[hoveredMeta.id] === 'on_table' ? 'Masanın üzərində' : 'Qutunun içində'}
          </div>
          <div className="font-serif text-lg font-bold text-[#fbf3e4]">{hoveredMeta.titleAz}</div>
        </div>
      )}

      {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      {boxOpened && !inspectingId && (
        <div
          className={`fixed bottom-4 left-1/2 z-20 -translate-x-1/2 transition-transform duration-300 ${
            dockCollapsed ? 'translate-y-[calc(100%-26px)]' : 'translate-y-0'
          }`}
        >
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="mb-1 flex items-center gap-1 rounded-t-md border border-b-0 border-[#394d3f] bg-[#0e1a13]/92 px-3 py-1 text-[11px] font-medium text-[#cfc4ae] hover:text-white"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-3 w-3" /> İdarəetmə
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" /> Gizlət (H)
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-xl border border-[#394d3f] bg-[#0e1a13]/95 px-4 py-2.5 shadow-2xl">
              {/* SFX toggle */}
              <button
                type="button"
                onClick={toggleMute}
                className="flex items-center gap-1.5 rounded-md border border-[#314538] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#ebe2d2] hover:border-[#c59b47] whitespace-nowrap"
                title="Səs effektləri (M)"
              >
                {sfxEnabled ? <Volume2 className="h-3.5 w-3.5 text-[#e7c97f]" /> : <VolumeX className="h-3.5 w-3.5 text-[#a19580]" />}
                <span>Səs {sfxEnabled ? 'Açıq' : 'Səssiz'}</span>
              </button>

              {/* Rainforest ambience toggle */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setAmbientEnabled((prev) => {
                    const next = !prev;
                    soundEngine.setAmbientEnabled(next);
                    return next;
                  });
                }}
                className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs whitespace-nowrap transition-colors ${
                  ambientEnabled
                    ? 'border-[#c59b47] bg-[#223d2c] text-[#f8ecd2]'
                    : 'border-[#314538] bg-[#16271d] text-[#c7bca7] hover:border-[#c59b47]'
                }`}
                title="Tropik meşə fon səsi"
              >
                <Trees className="h-3.5 w-3.5" />
                <span>Meşə səsi</span>
              </button>

              {/* Volume slider */}
              <label className="flex items-center gap-1.5 text-xs text-[#c7bca7]">
                <span className="sr-only">Səs səviyyəsi</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setVolume(val);
                    soundEngine.setVolume(val);
                  }}
                  className="w-16 accent-[#c59b47] cursor-pointer"
                />
              </label>

              <span className="h-4 w-px bg-[#2b3d31]" aria-hidden="true" />

              {/* Reset camera */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  sceneRef.current?.resetCamera();
                }}
                className="flex items-center gap-1.5 rounded-md border border-[#314538] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#ebe2d2] hover:border-[#c59b47] whitespace-nowrap"
                title="Kameranı sıfırla (R)"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Kamera (R)</span>
              </button>

              {/* Quality Toggle */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  const next: RenderQuality = quality === 'high' ? 'standard' : 'high';
                  setQuality(next);
                  sceneRef.current?.setQuality(next);
                }}
                className="flex items-center gap-1.5 rounded-md border border-[#314538] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#ebe2d2] hover:border-[#c59b47] whitespace-nowrap"
                title="Qrafika keyfiyyətini dəyiş"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{quality === 'high' ? 'Yüksək Qrafika' : 'Standart Qrafika'}</span>
              </button>

              {/* Bibliography quick access */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBibQuick(true);
                }}
                className="flex items-center gap-1.5 rounded-md border border-[#314538] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#ebe2d2] hover:border-[#c59b47] whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Mənbələr</span>
              </button>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={toggleFullscreen}
                className="flex items-center gap-1.5 rounded-md border border-[#314538] bg-[#16271d] px-2.5 py-1.5 text-xs text-[#ebe2d2] hover:border-[#c59b47] whitespace-nowrap"
                title="Tam ekran (F)"
              >
                {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                <span>{isFullscreen ? 'Çıx' : 'Tam ekran (F)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Artifact Inspection View */}
      {inspectingMeta && (
        <InspectionModal
          meta={inspectingMeta}
          previousState={preInspectState}
          onPlaceOnTable={handlePlaceOnTable}
          onReturnToBox={handleReturnToBox}
          onRotate3D={(delta) => sceneRef.current?.rotateInspectPreview(delta)}
        />
      )}

      {/* Final Scene Overlay */}
      {showFinaleCard && !inspectingId && (
        <FinaleOverlay
          onRestart={handleRestart}
          onInspectTable={() => setShowFinaleCard(false)}
        />
      )}

      {/* Quick Bibliography Modal */}
      {showBibQuick && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-xl border border-[#c59b47]/60 bg-[#0f1d15] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#293d30] px-6 py-4">
              <div>
                <div className="text-xs font-mono text-[#d9b664]">SURINAME: THE UNBOXING</div>
                <h3 className="font-serif text-2xl font-bold text-[#fbf3e4]">
                  Tam Ədəbiyyat Siyahısı
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBibQuick(false);
                }}
                className="rounded-lg border border-[#3a5243] px-3 py-1.5 text-xs text-[#dfd4be] hover:border-[#c59b47]"
              >
                Bağla
              </button>
            </div>
            <div className="flex-1 overflow-y-auto museum-scroll p-6 space-y-3.5">
              {COMPLETE_BIBLIOGRAPHY.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="rounded-lg border border-[#2a3f32] bg-[#15261c] p-4 text-sm"
                >
                  <div className="font-mono text-xs text-[#d9b664]">
                    [{idx + 1}] {entry.authorOrOrg} ({entry.year})
                  </div>
                  <div className="mt-1 font-serif text-base font-semibold text-[#fbf3e4]">
                    {entry.title}
                  </div>
                  <div className="text-xs text-[#b8ac96]">{entry.publicationOrPublisher}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#ded4c0]">{entry.noteAz}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
