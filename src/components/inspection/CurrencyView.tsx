import { useState } from 'react';
import { RotateCw, ShieldAlert } from 'lucide-react';
import { CURRENCY_CONTENT } from '../../data/artifactsExtendedData';
import { soundEngine } from '../../audio/soundEngine';

export function CurrencyView() {
  const [flipped, setFlipped] = useState(false);

  const flipNote = () => {
    soundEngine.playBanknoteRustle();
    setFlipped((f) => !f);
  };

  return (
    <div className="space-y-5">
      {/* Mandatory Non-Currency Souvenir Warning */}
      <div className="flex items-center gap-3 rounded-lg border-2 border-[#a52834] bg-[#361116] px-4 py-3 text-[#fdeced]">
        <ShieldAlert className="h-5 w-5 shrink-0 text-[#f59ea7]" />
        <div className="text-sm font-bold tracking-wide">
          {CURRENCY_CONTENT.disclaimerBannerAz}
        </div>
      </div>

      {/* Interactive Flippable Souvenir Banknote */}
      <div className="card-flip-perspective">
        <div className={`card-flip-inner relative h-56 w-full ${flipped ? 'is-flipped' : ''}`}>
          {/* FRONT */}
          <div
            onClick={flipNote}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                flipNote();
              }
            }}
            className="card-flip-face absolute inset-0 flex flex-col justify-between rounded-xl border-2 border-[#2f5d42] bg-[#eae3cb] p-5 text-[#17281e] cursor-pointer shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] font-mono tracking-wider text-[#2f5d42]">
                  CENTRALE BANK VAN SURINAME · RƏMZİ TƏDRİS NÜMUNƏSİ
                </div>
                <div className="mt-1 font-serif text-2xl font-bold text-[#1b4736]">
                  SURİNAM DOLLARI (SRD)
                </div>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#c59b47] bg-[#2f5d42] text-2xl text-[#ecc81d]">
                ★
              </div>
            </div>

            <div className="my-2 flex items-center justify-between gap-4">
              <div className="text-xs leading-relaxed text-[#34483a] max-w-sm">
                Rəsmi Surinam əskinaslarında etnik lider portretləri əvəzinə bütün ölkəni təmsil edən tropik flora, nadir quşlar və Paramaribo tarixi binaları təsvir olunur.
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playCoinClink();
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#9e7726] bg-[#d9b25f] text-xs font-bold text-[#3b2a08] shadow hover:scale-105 transition-transform"
                  title="Sikkə səsini dinlə"
                >
                  100c
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playCoinClink();
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#8c969e] bg-[#cfd6db] text-xs font-bold text-[#222b32] shadow hover:scale-105 transition-transform"
                  title="Sikkə səsini dinlə"
                >
                  25c
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded bg-[#8b2635] px-3 py-1.5 text-xs font-bold text-[#fdf6e9]">
              <span>{CURRENCY_CONTENT.disclaimerBannerAz}</span>
              <span className="inline-flex items-center gap-1 font-normal">
                <RotateCw className="h-3.5 w-3.5" /> Çevir
              </span>
            </div>
          </div>

          {/* BACK */}
          <div
            onClick={flipNote}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                flipNote();
              }
            }}
            className="card-flip-face card-flip-back absolute inset-0 flex flex-col justify-between rounded-xl border-2 border-[#8b2635] bg-[#f4ebd4] p-5 text-[#241b13] cursor-pointer shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-[#d6c29d] pb-2">
              <div className="font-serif text-lg font-bold text-[#8b2635]">
                Arxa Üz · Milli Gerb və Şüar
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1b4736]">
                <RotateCw className="h-3.5 w-3.5" /> Ön üzə çevir
              </span>
            </div>

            <div className="text-center space-y-1.5 my-2">
              <div className="font-serif text-xl font-bold tracking-wide text-[#1b4736]">
                JUSTITIA – PIETAS – FIDES
              </div>
              <div className="text-xs text-[#594731]">
                “Ədalət – Mərhəmət – Sədaqət” (Surinam Respublikasının Dövlət Gerbinin şüarı)
              </div>
              <div className="text-xs text-[#594731] max-w-md mx-auto">
                Beşguşəli ulduz Surinam cəmiyyətini formalaşdıran beş qitədən gələn xalqların harmoniyasını simvolizə edir.
              </div>
            </div>

            <div className="rounded bg-[#8b2635] px-3 py-1.5 text-center text-xs font-bold text-[#fdf6e9]">
              {CURRENCY_CONTENT.disclaimerBannerAz}
            </div>
          </div>
        </div>
      </div>

      {/* Academic Analysis */}
      <div className="rounded-lg border border-[#c7b38e] bg-[#fbf5e8] p-5 text-[#241b13] space-y-4">
        <div>
          <h4 className="font-serif text-xl font-bold text-[#1e3b2b]">{CURRENCY_CONTENT.currencyNameAz}</h4>
          <p className="mt-1 text-sm text-[#4f3d28]">
            {CURRENCY_CONTENT.introducedAz} Emissiya qurumu: {CURRENCY_CONTENT.issuerAz}
          </p>
        </div>

        <p className="text-sm leading-relaxed rounded-md border border-[#d6c29d] bg-[#f3ead5] p-3.5 text-[#2d2218]">
          {CURRENCY_CONTENT.verifiedDesignFactsAz}
        </p>

        <div className="space-y-3">
          {CURRENCY_CONTENT.symbolismPointsAz.map((pt) => (
            <div key={pt.titleAz}>
              <div className="font-semibold text-[#1e3b2b] text-sm">{pt.titleAz}</div>
              <p className="text-sm leading-relaxed text-[#372a1e]">{pt.bodyAz}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-[#324739] bg-[#14231a] p-4 text-xs text-[#cbbda6]">
        <div className="font-semibold text-[#e6c982] mb-1">Mənbələr</div>
        <ul className="list-disc pl-4 space-y-1">
          {CURRENCY_CONTENT.sources.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
