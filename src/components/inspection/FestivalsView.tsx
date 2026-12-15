import { useState } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import { FESTIVAL_INVITATIONS } from '../../data/artifactsExtendedData';
import { ASSET_IMAGES } from '../../data/surinameData';
import { soundEngine } from '../../audio/soundEngine';

export function FestivalsView() {
  const [idx, setIdx] = useState(0);
  const fest = FESTIVAL_INVITATIONS[idx];

  return (
    <div className="space-y-5">
      {/* Festival Ticket Strip */}
      <div className="flex flex-wrap gap-1.5">
        {FESTIVAL_INVITATIONS.map((f, i) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              soundEngine.playCardFlip();
              setIdx(i);
            }}
            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              i === idx
                ? 'border-[#c59b47] bg-[#c59b47] text-[#141a14] font-semibold'
                : 'border-[#2e4436] bg-[#16271d] text-[#dfd4be] hover:border-[#c59b47]'
            }`}
          >
            {f.nameAz.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Distinct Styled Invitation Ticket */}
      <div
        className="rounded-xl border-2 p-6 shadow-lg transition-colors duration-300"
        style={{
          backgroundColor: fest.colorScheme.bg,
          borderColor: fest.colorScheme.accent,
          color: fest.colorScheme.ink,
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4" style={{ borderColor: `${fest.colorScheme.accent}44` }}>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider" style={{ color: fest.colorScheme.accent }}>
              <Calendar className="h-3.5 w-3.5" />
              <span>{fest.dateRuleAz}</span>
            </div>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-bold">{fest.nameAz}</h3>
            <div className="text-sm opacity-80">{fest.communityAz}</div>
          </div>
          <div
            className="rounded-md border px-3 py-1.5 text-xs font-mono font-semibold"
            style={{ borderColor: fest.colorScheme.accent, color: fest.colorScheme.accent }}
          >
            RƏSMİ DƏVƏTNAMƏ № 0{idx + 1}
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-lg border" style={{ borderColor: `${fest.colorScheme.accent}44` }}>
          <img
            src={ASSET_IMAGES.festivals}
            alt="Surinam festival rəngləri və ənənəvi mərasim sənətkarlığı"
            referrerPolicy="no-referrer"
            className="h-44 w-full object-cover"
          />
        </div>

        <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed">
          <div>
            <span className="font-bold">Tarixi mənşəyi: </span>
            {fest.originsAz}
          </div>
          <div>
            <span className="font-bold">Dini və mədəni mənası: </span>
            {fest.meaningAz}
          </div>
          <div>
            <span className="font-bold">Qeyd olunma ənənələri: </span>
            {fest.traditionsAz}
          </div>
          <div>
            <span className="font-bold">Ənənəvi geyim, yemək və musiqi: </span>
            {fest.attireFoodMusicAz}
          </div>
          <div
            className="rounded-md border p-3 text-sm"
            style={{
              borderColor: `${fest.colorScheme.accent}55`,
              backgroundColor: `${fest.colorScheme.accent}12`,
            }}
          >
            <div className="flex items-center gap-1.5 font-bold mb-1" style={{ color: fest.colorScheme.accent }}>
              <Sparkles className="h-4 w-4" />
              <span>Surinam cəmiyyətində rolu</span>
            </div>
            <p>{fest.societalRoleAz}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
