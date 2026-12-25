import React, { useState } from 'react';
import {
  ArrowRightLeft,
  ClipboardCheck,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { AvatarStudioView } from './components/avatar/AvatarStudioView';
import { CompareView } from './components/compare/CompareView';
import { DossierView } from './components/dossier/DossierView';
import { SettingsModal } from './components/layout/SettingsModal';
import { WizardView } from './components/wizard/WizardView';
import { useStudioStore } from './hooks/useStudioStore';
import type { ActiveTab } from './types/suit';

const NAV_ITEMS: Array<{
  id: ActiveTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'wizard', label: 'Keuzes', icon: SlidersHorizontal },
  { id: 'avatar', label: 'Avatar', icon: UserCheck },
  { id: 'compare', label: 'Vergelijk', icon: ArrowRightLeft },
  { id: 'dossier', label: 'Dossier', icon: ClipboardCheck },
];

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('wizard');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const store = useStudioStore();

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleReset = () => {
    store.resetToRecommended();
    triggerToast('Hersteld naar aanbevolen startpunt');
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F4EE] text-[#1C1F1D]">
      {/* Sticky Sartorial Header with iPhone Notch Safe-Area */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E5DDD0] bg-[#1F3B2C] text-[#F7F4EE] pt-safe shadow-xs">
        <div className="mx-auto max-w-2xl px-4 h-14 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="font-serif text-lg sm:text-xl font-semibold tracking-wide leading-none truncate">
              Trouwpak Studio
            </h1>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-[#C5A567] truncate">
              Villa Castelletto · Nassau Tailors
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              title="Reset naar aanbevolen startpunt"
              aria-label="Reset naar aanbevolen startpunt"
              className="min-h-[40px] min-w-[40px] rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-[#F7F4EE] transition"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              title="Instellingen en JSON-backup"
              aria-label="Instellingen en JSON-backup"
              className="min-h-[40px] min-w-[40px] rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-[#C5A567] transition"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        {activeTab === 'wizard' && (
          <WizardView
            selections={store.selections}
            notes={store.notes}
            avatarState={store.avatarState}
            personalization={store.personalization}
            portraitPhoto={store.portraitPhoto}
            onSelectOption={store.selectOption}
            onUpdateNote={store.updateNote}
            onOpenFullAvatar={() => {
              setActiveTab('avatar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdatePersonalization={store.updatePersonalization}
          />
        )}

        {activeTab === 'avatar' && (
          <AvatarStudioView
            avatarState={store.avatarState}
            selections={store.selections}
            personalization={store.personalization}
            portraitPhoto={store.portraitPhoto}
            showroomPhotos={store.showroomPhotos}
            geminiApiKey={store.geminiApiKey}
            onUpdatePersonalization={store.updatePersonalization}
            onUploadPortrait={store.uploadPortraitPhoto}
            onClearPortrait={() => store.setPortraitPhoto(null)}
            onAddShowroomPhoto={store.addShowroomPhoto}
            onRemoveShowroomPhoto={store.removeShowroomPhoto}
            onResetDefaults={handleReset}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {activeTab === 'compare' && (
          <CompareView
            selections={store.selections}
            personalization={store.personalization}
            portraitPhoto={store.portraitPhoto}
            variants={store.variants}
            onSaveVariant={(name, note) => {
              store.saveVariant(name, note);
              triggerToast('Variant opgeslagen');
            }}
            onLoadVariant={(variant) => {
              store.loadVariant(variant);
              triggerToast(`${variant.name} geactiveerd`);
            }}
            onDeleteVariant={store.deleteVariant}
          />
        )}

        {activeTab === 'dossier' && (
          <DossierView
            selections={store.selections}
            notes={store.notes}
            avatarState={store.avatarState}
            personalization={store.personalization}
            portraitPhoto={store.portraitPhoto}
            checklist={store.checklist}
            showroomPhotos={store.showroomPhotos}
            onToggleChecklist={store.toggleChecklistItem}
            onAddChecklist={store.addChecklistItem}
            onRemoveChecklist={store.removeChecklistItem}
            onOpenSettings={() => setSettingsOpen(true)}
            onResetDefaults={handleReset}
          />
        )}
      </main>

      {/* Subtle Toast Banner */}
      {toast && (
        <div className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#1C1F1D] px-4 py-2 text-xs font-medium text-[#F7F4EE] shadow-lg">
          {toast}
        </div>
      )}

      {/* Single-Thumb iPhone Bottom Tab Navigation with Safe-Area Inset */}
      <nav
        aria-label="Hoofdnavigatie"
        className="no-print fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5DDD0] bg-[#FDFBF7]/95 backdrop-blur-md pb-safe"
      >
        <div className="mx-auto max-w-2xl grid grid-cols-4 px-2 pt-1.5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition ${
                  active ? 'text-[#1F3B2C]' : 'text-[#767B78] hover:text-[#1C1F1D]'
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition ${
                    active ? 'bg-[#E9EFEA] text-[#1F3B2C]' : ''
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className={`text-[11px] ${active ? 'font-bold' : 'font-medium'}`}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <SettingsModal
        open={settingsOpen}
        geminiApiKey={store.geminiApiKey}
        onClose={() => setSettingsOpen(false)}
        onSaveGeminiKey={store.setGeminiApiKey}
        onExportBackup={store.exportBackupJson}
        onImportBackup={store.importBackupJson}
        onResetDefaults={handleReset}
      />
    </div>
  );
}

export default App;
