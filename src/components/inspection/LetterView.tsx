import { LETTER_CONTENT } from '../../data/surinameData';

export function LetterView() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#c7b38e] bg-[#fbf5e8] p-6 sm:p-8 text-[#241b13] shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#d9c9a8] pb-4">
          <div className="space-y-1 text-xs font-mono text-[#6a553c]">
            <div>GÖNDƏRƏN: {LETTER_CONTENT.fromAddress}</div>
            <div>ÜNVAN: {LETTER_CONTENT.toAddress}</div>
            <div>TARİX: {LETTER_CONTENT.postmarkDate}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="border-2 border-dashed border-[#2f5d42] bg-[#2f5d42] px-3 py-2 text-center text-[#f7f0e2]">
              <div className="text-[10px] font-mono tracking-wider">SURINAME</div>
              <div className="text-lg leading-tight text-[#ecc81d]">★</div>
              <div className="text-[10px] font-mono">175c</div>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#8b2635] bg-[#8b2635] text-sm font-bold text-[#f9eed7]">
              SR
            </div>
          </div>
        </div>

        <h3 className="mt-6 font-serif text-2xl sm:text-3xl font-semibold italic text-[#7a1e28]">
          {LETTER_CONTENT.openingSalutation}
        </h3>

        <div className="mt-5 space-y-4 text-[16px] leading-[1.78] text-[#281e15]">
          {LETTER_CONTENT.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#7a1e28]'
                  : ''
              }
            >
              {p}
            </p>
          ))}
        </div>

        <div className="mt-7 border-t border-[#d9c9a8] pt-4 text-right font-serif text-lg italic text-[#4c3926]">
          {LETTER_CONTENT.closingSignature}
        </div>
      </div>

      <div className="rounded-lg border border-[#324739] bg-[#14231a] p-4 text-xs text-[#cbbda6]">
        <div className="font-semibold text-[#e6c982] mb-1.5">Akademik mənbələr</div>
        <ul className="list-disc pl-4 space-y-1">
          {LETTER_CONTENT.sources.map((src, idx) => (
            <li key={idx}>{src}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
