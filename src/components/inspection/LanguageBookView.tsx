import { useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { LANGUAGE_ENTRIES } from '../../data/surinameData';
import { soundEngine } from '../../audio/soundEngine';

export function LanguageBookView() {
  const [page, setPage] = useState(0);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const entry = LANGUAGE_ENTRIES[page];

  const turnPage = (nextPage: number) => {
    soundEngine.playPageTurn();
    setPage(nextPage);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingText(null);
    }
  };

  const canSpeak = (langCode: string | null): boolean => {
    if (!langCode || typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
    const voices = window.speechSynthesis.getVoices();
    const prefix = langCode.split('-')[0].toLowerCase();
    return voices.some((v) => v.lang.toLowerCase().startsWith(prefix));
  };

  const speakPhrase = (phrase: string, langCode: string | null) => {
    if (!langCode || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase);
    utter.lang = langCode;
    utter.rate = 0.9;
    utter.onend = () => setSpeakingText(null);
    utter.onerror = () => setSpeakingText(null);
    setSpeakingText(phrase);
    window.speechSynthesis.speak(utter);
  };

  const speechAvailable = canSpeak(entry.speechCode);

  return (
    <div className="space-y-4">
      {/* Page Index */}
      <div className="flex flex-wrap gap-1.5">
        {LANGUAGE_ENTRIES.map((lang, idx) => (
          <button
            key={lang.id}
            type="button"
            onClick={() => turnPage(idx)}
            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              idx === page
                ? 'border-[#c59b47] bg-[#c59b47] text-[#141a14] font-semibold'
                : 'border-[#2e4436] bg-[#16271d] text-[#dfd4be] hover:border-[#c59b47]'
            }`}
          >
            {idx + 1}. {lang.nameAz.split(' (')[0]}
          </button>
        ))}
      </div>

      {/* Hardcover Booklet Spread */}
      <div className="rounded-xl border-4 border-[#1b4736] bg-[#fbf5e8] p-6 text-[#241b13] shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-[#dfd0b1] pb-4">
          <div>
            <div className="text-xs font-mono text-[#1b4736]">
              SƏHİFƏ {page + 1} / {LANGUAGE_ENTRIES.length} · SURİNAM DİL KİTABÇASI
            </div>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#1b4736]">
              {entry.nameAz}
            </h3>
            <div className="text-sm italic text-[#6d5539]">{entry.nativeName}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => turnPage((page - 1 + LANGUAGE_ENTRIES.length) % LANGUAGE_ENTRIES.length)}
              className="rounded border border-[#bfa882] p-1.5 hover:bg-[#eee2c9]"
              aria-label="Əvvəlki səhifə"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => turnPage((page + 1) % LANGUAGE_ENTRIES.length)}
              className="rounded border border-[#bfa882] p-1.5 hover:bg-[#eee2c9]"
              aria-label="Növbəti səhifə"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed">
          <div>
            <span className="font-semibold text-[#1b4736]">Tarixi mənşəyi: </span>
            {entry.originAz}
          </div>
          <div>
            <span className="font-semibold text-[#1b4736]">Cəmiyyətdəki rolu: </span>
            {entry.roleAz}
          </div>
          <div>
            <span className="font-semibold text-[#1b4736]">İstifadə edən icmalar: </span>
            {entry.speakersAz}
          </div>
          <div>
            <span className="font-semibold text-[#1b4736]">Gündəlik istifadə: </span>
            {entry.everydayUsageAz}
          </div>
          <div>
            <span className="font-semibold text-[#1b4736]">Mədəni əhəmiyyəti: </span>
            {entry.significanceAz}
          </div>
        </div>

        {/* Verified Greetings & Pronunciation */}
        <div className="mt-5 rounded-lg border border-[#d6c29d] bg-[#f4ebd6] p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="font-serif text-lg font-bold text-[#1b4736]">
              Təsdiqlənmiş salamlaşma nümunələri
            </h4>
          </div>

          <div className="mb-3 flex items-start gap-2 rounded bg-[#ebe0c5] px-3 py-2 text-xs text-[#4f3d28]">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#1b4736]" />
            <span>{entry.audioAvailabilityNoteAz}</span>
          </div>

          <div className="space-y-2.5">
            {entry.greetings.map((g) => (
              <div
                key={g.phrase}
                className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#decea9] bg-[#fcf8ee] px-3.5 py-2.5"
              >
                <div>
                  <div className="font-serif text-base font-bold text-[#231910]">{g.phrase}</div>
                  <div className="text-xs text-[#6d5539]">
                    Oxunuş: <span className="font-mono">{g.pronunciationGuideAz}</span> · Məna:{' '}
                    <span className="font-medium text-[#2b2016]">{g.meaningAz}</span>
                  </div>
                </div>
                {entry.speechCode && speechAvailable ? (
                  <button
                    type="button"
                    onClick={() => speakPhrase(g.phrase, entry.speechCode)}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      speakingText === g.phrase
                        ? 'bg-[#8b2635] text-white'
                        : 'bg-[#1b4736] text-white hover:bg-[#265f49]'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{speakingText === g.phrase ? 'Oxunur...' : 'Dinlə'}</span>
                  </button>
                ) : (
                  <span className="text-[11px] font-mono text-[#7c5c34]">
                    Yazılı nümunə
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
