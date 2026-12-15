import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { RELIGIOUS_OVERVIEW, RELIGIOUS_POSTCARDS } from '../../data/artifactsExtendedData';
import { soundEngine } from '../../audio/soundEngine';

export function PostcardsView() {
  const [selected, setSelected] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = RELIGIOUS_POSTCARDS[selected];

  const selectPostcard = (idx: number) => {
    soundEngine.playPostcardMove();
    setFlipped(false);
    setSelected(idx);
  };

  const flipCard = () => {
    soundEngine.playPostcardMove();
    setFlipped((f) => !f);
  };

  return (
    <div className="space-y-5">
      {/* Postcard Selector */}
      <div className="flex flex-wrap gap-1.5">
        {RELIGIOUS_POSTCARDS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPostcard(idx)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              idx === selected
                ? 'border-[#c59b47] bg-[#c59b47] text-[#141a14] font-semibold'
                : 'border-[#2e4436] bg-[#16271d] text-[#dfd4be] hover:border-[#c59b47]'
            }`}
          >
            {p.faithAz.split(' · ')[0]}
          </button>
        ))}
      </div>

      {/* Flippable Vintage Postcard */}
      <div className="card-flip-perspective">
        <div className={`card-flip-inner relative min-h-[390px] w-full ${flipped ? 'is-flipped' : ''}`}>
          {/* FRONT */}
          <div
            onClick={flipCard}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                flipCard();
              }
            }}
            className="card-flip-face absolute inset-0 flex flex-col justify-between rounded-xl border-4 border-[#f2e7cf] bg-[#fbf5e8] p-4 text-[#241b13] cursor-pointer shadow-lg"
          >
            <div className="relative h-56 w-full overflow-hidden rounded-md border border-[#d6c29d] bg-[#efe3c6]">
              <img
                src={card.imageUrl}
                alt={card.landmarkNameAz}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              {card.attributionAz && (
                <div className="absolute top-2 right-2 rounded bg-black/70 px-2 py-0.5 text-[10px] text-[#f4ead2]">
                  {card.attributionAz}
                </div>
              )}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3 text-white">
                <div className="text-[11px] font-mono text-[#e9cb85]">{card.locationAz}</div>
                <div className="font-serif text-lg font-bold">{card.landmarkNameAz}</div>
              </div>
            </div>

            <div className="mt-3 space-y-1.5">
              <div className="text-xs font-mono text-[#7c582b]">{card.share2012Note}</div>
              <p className="text-sm leading-relaxed text-[#2d2218]">{card.frontCaptionAz}</p>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-[#e1d1b1] pt-2.5 text-xs">
              <span className="font-mono text-[#6a553c]">POÇT AÇIQCASI · PARAMARİBO</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#8b2635]">
                <RotateCw className="h-3.5 w-3.5" />
                Arxa üzü oxu
              </span>
            </div>
          </div>

          {/* BACK */}
          <div className="card-flip-face card-flip-back absolute inset-0 overflow-y-auto museum-scroll rounded-xl border-4 border-[#f2e7cf] bg-[#fbf5e8] p-6 text-[#241b13] shadow-lg">
            <div className="flex items-start justify-between gap-3 border-b border-[#dfd0b1] pb-3">
              <div>
                <div className="text-xs font-mono text-[#7c582b]">{card.faithAz}</div>
                <h4 className="font-serif text-xl font-bold text-[#1e3b2b]">{card.landmarkNameAz}</h4>
              </div>
              <button
                type="button"
                onClick={flipCard}
                className="flex items-center gap-1.5 rounded-md bg-[#8b2635] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#711d2a] shrink-0"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Ön üzə çevir
              </button>
            </div>

            <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed">
              <div>
                <span className="font-semibold text-[#1e3b2b]">Tarixi və memarlığı: </span>
                {card.historyAz}
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Dinlərarası birgəyaşayış: </span>
                {card.coexistenceSignificanceAz}
              </div>
              <div className="rounded-md border border-[#d6c29d] bg-[#f3ead5] p-3 text-xs leading-relaxed text-[#3b2c1c]">
                <span className="font-bold text-[#8b2635]">Hüquq və sosial reallıq fərqi: </span>
                {card.criticalNoteAz}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legal vs Reality Overview */}
      <div className="rounded-lg border border-[#324739] bg-[#14231a] p-4 space-y-2.5">
        <h4 className="font-serif text-base font-semibold text-[#e6c982]">
          Dini azadlıq: Konstitusiya təminatı və gündəlik reallıq
        </h4>
        <p className="text-xs leading-relaxed text-[#e5dccb]">{RELIGIOUS_OVERVIEW.legalVsRealityAz}</p>
        <div className="pt-2 border-t border-[#293d31] text-[11px] text-[#b4a995]">
          Mənbələr: {RELIGIOUS_OVERVIEW.sources.join(' · ')}
        </div>
      </div>
    </div>
  );
}
