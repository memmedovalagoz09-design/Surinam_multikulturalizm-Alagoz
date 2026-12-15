import { useState } from 'react';
import { FileText, MessageSquare } from 'lucide-react';
import { DOSSIER_CONTENT } from '../../data/artifactsExtendedData';
import { soundEngine } from '../../audio/soundEngine';

export function DossierView() {
  const [docIndex, setDocIndex] = useState(0);
  const [showQuestions, setShowQuestions] = useState(false);
  const doc = DOSSIER_CONTENT.documents[docIndex];

  return (
    <div className="space-y-5">
      {/* Classified Dossier Stamp Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-[#8b2635] bg-[#2a1215] px-4 py-3">
        <div>
          <div className="font-mono text-sm font-bold tracking-widest text-[#f2a0a8]">
            {DOSSIER_CONTENT.stampText}
          </div>
          <div className="text-xs text-[#e8d6d0]">{DOSSIER_CONTENT.subtitleAz}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            soundEngine.playFolderOpen();
            setShowQuestions((q) => !q);
          }}
          className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            showQuestions
              ? 'border-[#c59b47] bg-[#c59b47] text-[#141a14]'
              : 'border-[#a54c54] bg-[#431b20] text-[#fcecee] hover:border-[#c59b47]'
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>{showQuestions ? 'Tədqiqat Sənədlərinə Qayıt' : 'Auditoriya Müzakirə Sualları'}</span>
        </button>
      </div>

      {!showQuestions ? (
        <>
          {/* Document Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {DOSSIER_CONTENT.documents.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundEngine.playPaperRustle();
                  setDocIndex(idx);
                }}
                className={`flex items-start gap-2 rounded-md border p-2.5 text-left transition-colors ${
                  idx === docIndex
                    ? 'border-[#c59b47] bg-[#293d30] text-white'
                    : 'border-[#2f4537] bg-[#16271d] text-[#d6cbb8] hover:border-[#c59b47]'
                }`}
              >
                <FileText className="h-4 w-4 shrink-0 mt-0.5 text-[#c59b47]" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-[#c59b47] truncate">
                    {d.numberLabel.split(' · ')[0]}
                  </div>
                  <div className="text-xs font-medium leading-snug line-clamp-2">{d.titleAz}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Active Academic Document */}
          <div className="rounded-xl border border-[#c7b38e] bg-[#fbf5e8] p-6 text-[#241b13] shadow-lg">
            <div className="border-b border-[#dfd0b1] pb-3">
              <div className="text-xs font-mono font-semibold text-[#8b2635]">{doc.numberLabel}</div>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#1f2c23]">{doc.titleAz}</h3>
              <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#6a553c]">
                {doc.keyTopicsAz.map((t, i) => (
                  <span key={t}>
                    {t}
                    {i < doc.keyTopicsAz.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-[#281e15]">
              {doc.paragraphsAz.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {doc.evidenceBoxAz && (
              <div className="mt-5 rounded-md border border-[#d6c29d] bg-[#f3ead5] p-4 text-sm leading-relaxed text-[#3b2c1c]">
                {doc.evidenceBoxAz}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-[#c7b38e] bg-[#fbf5e8] p-6 text-[#241b13] shadow-lg space-y-4">
          <div className="border-b border-[#dfd0b1] pb-3">
            <div className="text-xs font-mono text-[#8b2635]">SEMİNAR VƏ TƏQDİMAT MÜZAKİRƏSİ</div>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#1f2c23]">
              Universitet Auditoriyası Üçün Tənqidi Suallar
            </h3>
          </div>
          <ol className="space-y-3.5 pl-5 list-decimal text-[15px] leading-relaxed text-[#281e15]">
            {DOSSIER_CONTENT.discussionQuestionsAz.map((q, i) => (
              <li key={i} className="pl-1">
                {q}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="rounded-lg border border-[#324739] bg-[#14231a] p-4 text-xs text-[#cbbda6]">
        <div className="font-semibold text-[#e6c982] mb-1.5">Akademik istinadlar</div>
        <ul className="list-disc pl-4 space-y-1">
          {DOSSIER_CONTENT.sources.map((src, i) => (
            <li key={i}>{src}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
