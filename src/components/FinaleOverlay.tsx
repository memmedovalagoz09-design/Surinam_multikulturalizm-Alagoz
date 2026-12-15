import { useState } from 'react';
import { BookOpen, RotateCcw, Eye, X } from 'lucide-react';
import { COMPLETE_BIBLIOGRAPHY } from '../data/artifactsExtendedData';
import { soundEngine } from '../audio/soundEngine';

interface FinaleOverlayProps {
  onRestart: () => void;
  onInspectTable: () => void;
}

export function FinaleOverlay({ onRestart, onInspectTable }: FinaleOverlayProps) {
  const [showBibliography, setShowBibliography] = useState(false);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30 flex items-end sm:items-center justify-center p-4 sm:p-6">
        <div className="pointer-events-auto w-full max-w-2xl rounded-2xl border border-[#c59b47]/60 bg-[#0d1912]/95 p-6 sm:p-8 text-center shadow-2xl">
          <div className="text-xs font-mono tracking-widest text-[#d9b664]">
            BÜTÜN 10 ARTEFAKT KƏŞF EDİLDİ · QUTUNUN DİBİNDƏKİ GİZLİ MESAJ
          </div>

          <blockquote className="mt-4 border-y border-[#c59b47]/30 py-5 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#fbf3e4]">
            “Bir ölkəni anlamaq üçün onun yalnız bir mədəniyyətini deyil, bütün mədəniyyətlərinin bir-biri ilə necə yaşadığını anlamaq lazımdır.”
          </blockquote>

          <div className="mt-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-[#e7c97f]">
              SURINAME: THE UNBOXING
            </h2>
            <p className="mt-1 font-serif text-lg italic text-[#dfd3bc]">
              Bir qutu. Bir ölkə. Min mədəniyyət.
            </p>
          </div>

          <div className="mt-5 space-y-0.5 text-sm text-[#cfc4ae]">
            <div className="font-semibold text-[#f7efe0]">Alagöz Məmmədova</div>
            <div>Mingəçevir Dövlət Universiteti</div>
            <div className="text-xs font-mono text-[#c59b47]">Multikulturalizm</div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setShowBibliography(true);
              }}
              className="flex items-center gap-2 rounded-lg border border-[#c59b47] bg-[#1a2e22] px-4 py-2.5 text-sm font-semibold text-[#f7eedc] hover:bg-[#233e2d]"
            >
              <BookOpen className="h-4 w-4 text-[#e7c97f]" />
              <span>Tam Ədəbiyyat Siyahısı</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onInspectTable();
              }}
              className="flex items-center gap-2 rounded-lg border border-[#425a48] bg-[#132219] px-4 py-2.5 text-sm font-medium text-[#dfd4be] hover:border-[#c59b47]"
            >
              <Eye className="h-4 w-4" />
              <span>Masaya və qutuya bax</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onRestart();
              }}
              className="flex items-center gap-2 rounded-lg bg-[#c59b47] px-5 py-2.5 text-sm font-bold text-[#141a14] hover:bg-[#d6ad58]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Yenidən başla</span>
            </button>
          </div>
        </div>
      </div>

      {showBibliography && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-xl border border-[#c59b47]/60 bg-[#0f1d15] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#293d30] px-6 py-4">
              <div>
                <div className="text-xs font-mono text-[#d9b664]">AKADEMİK MƏNBƏLƏR</div>
                <h3 className="font-serif text-2xl font-bold text-[#fbf3e4]">
                  Tam Ədəbiyyat Siyahısı
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBibliography(false);
                }}
                className="rounded-lg border border-[#3a5243] p-2 text-[#dfd4be] hover:border-[#c59b47]"
                aria-label="Bağla"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto museum-scroll p-6 space-y-4">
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
    </>
  );
}
