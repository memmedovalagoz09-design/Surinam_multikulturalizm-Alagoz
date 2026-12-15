import { useState } from 'react';
import { RotateCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { ASSET_IMAGES, ETHNIC_CARDS, type EthnicCommunityCard } from '../../data/surinameData';
import { soundEngine } from '../../audio/soundEngine';

function CulturalMotifSVG({ type, accent }: { type: EthnicCommunityCard['motifType']; accent: string }) {
  return (
    <svg viewBox="0 0 180 120" className="h-28 w-44" aria-hidden="true">
      <rect x="4" y="4" width="172" height="112" rx="8" fill="none" stroke={accent} strokeWidth="2" opacity="0.45" />
      {type === 'hindustani' && (
        <g stroke={accent} fill="none" strokeWidth="2.4">
          <path d="M55 92 L125 92 L116 55 C116 40 64 40 64 55 Z" fill={accent} fillOpacity="0.14" />
          <ellipse cx="90" cy="40" rx="22" ry="7" />
          <path d="M76 28 Q90 12 104 28" />
          <circle cx="90" cy="68" r="10" />
        </g>
      )}
      {type === 'maroon' && (
        <g stroke={accent} fill="none" strokeWidth="2.5">
          <path d="M35 60 L90 22 L145 60 L90 98 Z" fill={accent} fillOpacity="0.12" />
          <path d="M58 60 L90 38 L122 60 L90 82 Z" />
          <circle cx="90" cy="60" r="8" fill={accent} />
          <line x1="35" y1="60" x2="145" y2="60" strokeDasharray="4 4" />
        </g>
      )}
      {type === 'creole' && (
        <g stroke={accent} fill="none" strokeWidth="2.4">
          <path d="M50 88 C55 44 125 44 130 88 Z" fill={accent} fillOpacity="0.14" />
          <path d="M62 46 L90 20 L118 46" />
          <circle cx="90" cy="56" r="11" />
        </g>
      )}
      {type === 'javanese' && (
        <g stroke={accent} fill="none" strokeWidth="2.2">
          <circle cx="90" cy="60" r="34" fill={accent} fillOpacity="0.1" />
          <circle cx="90" cy="60" r="20" />
          <path d="M90 18 L98 52 L132 60 L98 68 L90 102 L82 68 L48 60 L82 52 Z" />
        </g>
      )}
      {type === 'mixed' && (
        <g stroke={accent} fill="none" strokeWidth="2.3">
          <circle cx="72" cy="60" r="24" fill={accent} fillOpacity="0.1" />
          <circle cx="108" cy="60" r="24" fill={accent} fillOpacity="0.1" />
          <circle cx="90" cy="44" r="20" />
        </g>
      )}
      {type === 'indigenous' && (
        <g stroke={accent} fill="none" strokeWidth="2.3">
          <ellipse cx="90" cy="70" rx="44" ry="22" fill={accent} fillOpacity="0.12" />
          <path d="M54 66 L72 52 L90 66 L108 52 L126 66" />
          <path d="M60 76 L76 62 L90 76 L104 62 L120 76" />
        </g>
      )}
      {type === 'chinese' && (
        <g stroke={accent} fill="none" strokeWidth="2.4">
          <circle cx="90" cy="60" r="30" fill={accent} fillOpacity="0.12" />
          <rect x="78" y="48" width="24" height="24" />
          <line x1="90" y1="22" x2="90" y2="98" />
          <line x1="52" y1="60" x2="128" y2="60" />
        </g>
      )}
      {type === 'european' && (
        <g stroke={accent} fill="none" strokeWidth="2.3">
          <path d="M46 92 L46 46 L90 22 L134 46 L134 92 Z" fill={accent} fillOpacity="0.12" />
          <rect x="76" y="60" width="28" height="32" />
          <circle cx="90" cy="40" r="7" />
        </g>
      )}
    </svg>
  );
}

export function IdentityCardsView() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = ETHNIC_CARDS[index];

  const selectCard = (nextIdx: number) => {
    soundEngine.playCardFlip();
    setFlipped(false);
    setIndex(nextIdx);
  };

  const toggleFlip = () => {
    soundEngine.playCardFlip();
    setFlipped((f) => !f);
  };

  return (
    <div className="space-y-4">
      {/* 8 Card Selector Strip */}
      <div className="flex flex-wrap gap-1.5">
        {ETHNIC_CARDS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectCard(idx)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap border ${
              idx === index
                ? 'bg-[#c59b47] text-[#141a14] border-[#c59b47]'
                : 'bg-[#16271d] text-[#dfd4be] border-[#2e4436] hover:border-[#c59b47]'
            }`}
          >
            {idx + 1}. {item.nameAz}
          </button>
        ))}
      </div>

      {/* Physical Flippable 3D Card */}
      <div className="card-flip-perspective">
        <div className={`card-flip-inner relative min-h-[430px] w-full ${flipped ? 'is-flipped' : ''}`}>
          {/* FRONT FACE */}
          <div
            onClick={toggleFlip}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
              }
            }}
            className="card-flip-face absolute inset-0 flex flex-col justify-between rounded-xl border-2 border-[#c59b47] bg-[#fbf5e8] p-6 text-[#241b13] cursor-pointer shadow-lg"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e1d1b1] pb-4">
              <div>
                <div className="text-xs font-mono text-[#7c582b]">
                  KOLLEKSİYA KARTI {index + 1} / {ETHNIC_CARDS.length}
                </div>
                <h3 className="mt-1 font-serif text-3xl font-bold" style={{ color: card.accentHex }}>
                  {card.nameAz}
                </h3>
                <div className="mt-0.5 text-sm text-[#5c4832]">{card.endonymNote}</div>
              </div>
              <div className="text-right text-xs font-mono text-[#5c4832] tabular-nums">
                {card.share2012}
              </div>
            </div>

            <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="flex flex-col items-center justify-center rounded-lg border border-[#dfd0b0] bg-[#f4ebd6] p-4">
                <CulturalMotifSVG type={card.motifType} accent={card.accentHex} />
                <p className="mt-2 text-center text-[11px] leading-snug text-[#5b4832]">
                  {card.illustrativeCaptionAz}
                </p>
              </div>
              <div className="overflow-hidden rounded-lg border border-[#dfd0b0]">
                <img
                  src={ASSET_IMAGES.crafts}
                  alt="Surinam mədəni sənətkarlıq irsi — illüstrativ təsvir"
                  referrerPolicy="no-referrer"
                  className="h-36 w-full object-cover"
                />
                <div className="bg-[#f2e8d2] px-3 py-1.5 text-[11px] text-[#55422d]">
                  İllüstrativ sənətkarlıq və mədəni irs nümunəsi (fərdi antropoloji tipaj deyil).
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e1d1b1] pt-3 text-xs text-[#634e37]">
              <span>Qeyd: Etnik kimlik xarici görünüşlə müəyyən edilmir; hər icma daxilən müxtəlifdir.</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#8b2635] shrink-0">
                <RotateCw className="h-3.5 w-3.5" />
                Çevir
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="card-flip-face card-flip-back absolute inset-0 overflow-y-auto museum-scroll rounded-xl border-2 border-[#c59b47] bg-[#fbf5e8] p-6 text-[#241b13] shadow-lg">
            <div className="flex items-center justify-between gap-2 border-b border-[#e1d1b1] pb-3">
              <div>
                <h4 className="font-serif text-2xl font-bold" style={{ color: card.accentHex }}>
                  {card.nameAz} — Akademik Profil
                </h4>
                <span className="text-xs font-mono text-[#6a553c]">{card.share2012}</span>
              </div>
              <button
                type="button"
                onClick={toggleFlip}
                className="flex items-center gap-1.5 rounded-md border border-[#8b2635] bg-[#8b2635] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#711d2a]"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Ön üzə çevir
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 text-[14px] leading-relaxed">
              <div>
                <span className="font-semibold text-[#1e3b2b]">Tarixi mənşəyi: </span>
                <span>{card.originsAz}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Gəliş və məskunlaşma tarixi: </span>
                <span>{card.arrivalHistoryAz}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Dillər: </span>
                <span>{card.languagesAz}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Daxili dini müxtəliflik: </span>
                <span>{card.religionsAz}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Mədəni ənənələr: </span>
                <span>{card.traditionsAz}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Surinam cəmiyyətinə töhfələr: </span>
                <span>{card.contributionsAz}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1e3b2b]">Müasir sosial vəziyyət: </span>
                <span>{card.contemporaryAz}</span>
              </div>
              <div className="rounded-md border border-[#d6c29d] bg-[#f3ead5] p-3 text-xs text-[#3b2c1c]">
                <span className="font-bold text-[#8b2635]">Təsdiqlənmiş fakt: </span>
                {card.verifiedFactAz}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Navigation Controls */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => selectCard((index - 1 + ETHNIC_CARDS.length) % ETHNIC_CARDS.length)}
          className="flex items-center gap-1.5 rounded-md border border-[#3a5243] bg-[#16271d] px-3 py-2 text-xs font-medium text-[#efe5d4] hover:border-[#c59b47]"
        >
          <ChevronLeft className="h-4 w-4" />
          Əvvəlki icma
        </button>
        <button
          type="button"
          onClick={toggleFlip}
          className="flex items-center gap-1.5 rounded-md border border-[#c59b47] bg-[#2a3b2e] px-4 py-2 text-xs font-semibold text-[#f8ecd2] hover:bg-[#354c3a]"
        >
          <RotateCw className="h-3.5 w-3.5" />
          {flipped ? 'Ön üzü göstər' : 'Kartı çevir (Ətraflı oxu)'}
        </button>
        <button
          type="button"
          onClick={() => selectCard((index + 1) % ETHNIC_CARDS.length)}
          className="flex items-center gap-1.5 rounded-md border border-[#3a5243] bg-[#16271d] px-3 py-2 text-xs font-medium text-[#efe5d4] hover:border-[#c59b47]"
        >
          Növbəti icma
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
