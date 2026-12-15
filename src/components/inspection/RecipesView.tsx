import { useState } from 'react';
import { Clock, Utensils } from 'lucide-react';
import { RECIPE_CARDS } from '../../data/artifactsExtendedData';
import { ASSET_IMAGES } from '../../data/surinameData';
import { soundEngine } from '../../audio/soundEngine';

export function RecipesView() {
  const [idx, setIdx] = useState(0);
  const dish = RECIPE_CARDS[idx];

  return (
    <div className="space-y-5">
      {/* Culinary Hero Spread */}
      <div className="relative overflow-hidden rounded-lg border border-[#7c6540]">
        <img
          src={ASSET_IMAGES.cuisine}
          alt="Surinam milli mətbəxi: Roti, Pom və Saoto şorbası"
          referrerPolicy="no-referrer"
          className="h-44 w-full object-cover"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3.5 text-white">
          <div className="text-xs font-mono text-[#e7c77a]">QUTUDAN GƏLƏN RESEPT ARXİVİ</div>
          <div className="font-serif text-lg font-bold">
            Hind, Yava, Kreol, Yəhudi və Çin dadlarının ortaq süfrəsi
          </div>
        </div>
      </div>

      {/* Dish Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {RECIPE_CARDS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              soundEngine.playPaperRustle();
              setIdx(i);
            }}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              i === idx
                ? 'border-[#c59b47] bg-[#c59b47] text-[#141a14] font-semibold'
                : 'border-[#2e4436] bg-[#16271d] text-[#dfd4be] hover:border-[#c59b47]'
            }`}
          >
            {r.dishNameAz.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Warm Culinary Card */}
      <div className="rounded-xl border-2 border-[#b98d52] bg-[#fbf5e8] p-6 text-[#241b13] shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dfd0b1] pb-3">
          <div>
            <div className="text-xs font-mono text-[#8d4b27]">{dish.originTagAz}</div>
            <h3 className="mt-0.5 font-serif text-2xl font-bold text-[#2f1e10]">{dish.dishNameAz}</h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#6a553c]">
            <Clock className="h-3.5 w-3.5" />
            <span>{dish.prepTimeAz}</span>
          </div>
        </div>

        <div className="mt-4 space-y-4 text-[14.5px] leading-relaxed">
          <div>
            <div className="flex items-center gap-1.5 font-semibold text-[#8d4b27] mb-1.5">
              <Utensils className="h-4 w-4" />
              <span>Əsas inqrediyentlər</span>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[#2f2318]">
              {dish.ingredientsAz.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-semibold text-[#8d4b27]">Hazırlanma qaydası: </span>
            <span>{dish.methodAz}</span>
          </div>

          <div>
            <span className="font-semibold text-[#8d4b27]">Tarixi mənşəyi: </span>
            <span>{dish.historyAz}</span>
          </div>

          <div className="rounded-md border border-[#d6c29d] bg-[#f3ead5] p-3 text-sm text-[#352618]">
            <span className="font-bold text-[#1f4e3d]">Multikultural əlaqə: </span>
            {dish.multiculturalLinkAz}
          </div>
        </div>
      </div>
    </div>
  );
}
