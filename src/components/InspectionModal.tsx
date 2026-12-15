import { RotateCcw, RotateCw, ArrowDownToLine, ArchiveRestore } from 'lucide-react';
import type { ArtifactId, ArtifactLocationState, ArtifactMeta } from '../types/artifacts';
import { LetterView } from './inspection/LetterView';
import { AtlasView } from './inspection/AtlasView';
import { IdentityCardsView } from './inspection/IdentityCardsView';
import { MigrationMapView } from './inspection/MigrationMapView';
import { LanguageBookView } from './inspection/LanguageBookView';
import { PostcardsView } from './inspection/PostcardsView';
import { FestivalsView } from './inspection/FestivalsView';
import { RecipesView } from './inspection/RecipesView';
import { CurrencyView } from './inspection/CurrencyView';
import { DossierView } from './inspection/DossierView';

interface InspectionModalProps {
  meta: ArtifactMeta;
  previousState: ArtifactLocationState;
  onPlaceOnTable: () => void;
  onReturnToBox: () => void;
  onRotate3D: (deltaYaw: number) => void;
}

function renderArtifactContent(id: ArtifactId) {
  switch (id) {
    case 'letter':
      return <LetterView />;
    case 'atlas':
      return <AtlasView />;
    case 'identity_cards':
      return <IdentityCardsView />;
    case 'migration_map':
      return <MigrationMapView />;
    case 'language_book':
      return <LanguageBookView />;
    case 'postcards':
      return <PostcardsView />;
    case 'festivals':
      return <FestivalsView />;
    case 'recipes':
      return <RecipesView />;
    case 'currency':
      return <CurrencyView />;
    case 'dossier':
      return <DossierView />;
  }
}

export function InspectionModal({
  meta,
  previousState,
  onPlaceOnTable,
  onReturnToBox,
  onRotate3D,
}: InspectionModalProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col lg:flex-row">
      {/* Left 3D Inspection Stage Controls (Transparent so 3D object remains fully interactive) */}
      <div className="pointer-events-none flex h-[34vh] lg:h-full lg:w-[44%] flex-col justify-between p-5">
        <div className="pointer-events-auto inline-flex w-fit items-center gap-2 rounded-lg border border-[#3a4f40] bg-[#0e1b13]/90 px-3.5 py-2 text-xs text-[#dfd4be]">
          <span className="font-mono text-[#d9b664]">ARTEFAKT {meta.code}</span>
          <span aria-hidden="true">·</span>
          <span>{meta.materialLabelAz}</span>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onRotate3D(-0.45)}
            className="flex items-center gap-1.5 rounded-lg border border-[#3a4f40] bg-[#0e1b13]/92 px-3 py-2 text-xs font-medium text-[#f4ead7] hover:border-[#c59b47]"
            title="Sola fırlat"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Sola fırlat</span>
          </button>
          <button
            type="button"
            onClick={() => onRotate3D(0.45)}
            className="flex items-center gap-1.5 rounded-lg border border-[#3a4f40] bg-[#0e1b13]/92 px-3 py-2 text-xs font-medium text-[#f4ead7] hover:border-[#c59b47]"
            title="Sağa fırlat"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Sağa fırlat</span>
          </button>
          <span className="rounded-lg bg-[#0e1b13]/85 px-3 py-2 text-xs text-[#cbbda4]">
            3D modeli döndürmək üçün üzərindən tutub sürüşdürün · Təkərlə yaxınlaşdırın
          </span>
        </div>
      </div>

      {/* Right Museum Editorial Content Sheet */}
      <aside
        className="pointer-events-auto flex h-[66vh] lg:h-full lg:w-[56%] flex-col border-t lg:border-t-0 lg:border-l border-[#374a3c] bg-[#0e1a13]/97 shadow-2xl"
        aria-label={meta.titleAz}
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-4 border-b border-[#293d30] px-6 py-5">
          <div>
            <div className="text-xs font-mono tracking-wider text-[#d9b664]">
              SURINAME: THE UNBOXING · EKSPOZİSİYA {meta.code}/10
            </div>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#f8efe0]">
              {meta.titleAz}
            </h2>
            <p className="mt-0.5 text-sm text-[#c9bda6]">{meta.subtitleAz}</p>
          </div>
          <div className="text-xs font-mono text-[#a99c85] whitespace-nowrap">
            ESC — geri
          </div>
        </header>

        {/* Scrollable Academic Body */}
        <div className="flex-1 overflow-y-auto museum-scroll px-6 py-5">
          {renderArtifactContent(meta.id)}
        </div>

        {/* Mandatory Action Footer: "Kənara qoy" & "Qutuya qaytar" */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#293d30] bg-[#0b150f] px-6 py-4">
          <div className="text-xs text-[#b8ab95]">
            {previousState === 'on_table'
              ? 'Bu artefakt artıq masanın üzərində kəşf edilmiş kimi qeyd olunub.'
              : 'Məlumatı tamamladıqdan sonra artefaktı masaya qoyun və ya qutuya qaytarın.'}
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onReturnToBox}
              className="flex items-center gap-2 rounded-lg border border-[#455c4b] bg-[#16271d] px-4 py-2.5 text-sm font-medium text-[#ebe2d2] transition-colors hover:border-[#c59b47] hover:text-white whitespace-nowrap"
            >
              <ArchiveRestore className="h-4 w-4" />
              <span>Qutuya qaytar</span>
            </button>
            <button
              type="button"
              onClick={onPlaceOnTable}
              className="flex items-center gap-2 rounded-lg bg-[#c59b47] px-5 py-2.5 text-sm font-bold text-[#141a14] transition-colors hover:bg-[#d6ad58] whitespace-nowrap"
            >
              <ArrowDownToLine className="h-4 w-4" />
              <span>Kənara qoy</span>
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}
