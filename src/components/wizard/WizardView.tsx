import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  Maximize2,
  MessageSquarePlus,
  Sparkles,
  Sun,
} from 'lucide-react';
import { computeSelectionScores, getSelectedOptions, getVisibleCategories } from '../../data/suitData';
import type {
  AvatarPersonalization,
  AvatarState,
  Decision,
  SelectionState,
} from '../../types/suit';
import { GroomAvatar } from '../avatar/GroomAvatar';
import { OptionVisual } from '../diagrams/OptionVisual';

interface WizardViewProps {
  selections: SelectionState;
  notes: Record<string, string>;
  avatarState: AvatarState;
  personalization: AvatarPersonalization;
  portraitPhoto: string | null;
  onSelectOption: (decisionId: string, optionId: string, multiSelect?: boolean) => void;
  onUpdateNote: (key: string, text: string) => void;
  onOpenFullAvatar: () => void;
  onUpdatePersonalization: (patch: Partial<AvatarPersonalization>) => void;
}

const ScoreBar: React.FC<{
  count: number;
  icon: 'sun' | 'hat';
  label: string;
}> = ({ count, icon, label }) => {
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-[#F7F4EE] border border-[#E5DDD0] px-2 py-0.5 text-[11px] font-medium text-[#1C1F1D]">
      <span className="text-[10px] text-[#5C625E] mr-0.5">{label}</span>
      <span className="tracking-tight" aria-label={`${label} ${count} van 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < count ? 'opacity-100' : 'opacity-20'}>
            {icon === 'sun' ? '☀️' : '🎩'}
          </span>
        ))}
      </span>
    </div>
  );
};

const DecisionCard: React.FC<{
  decision: Decision;
  selections: SelectionState;
  avatarState: AvatarState;
  onSelectOption: (decisionId: string, optionId: string, multiSelect?: boolean) => void;
}> = ({ decision, selections, avatarState, onSelectOption }) => {
  const [whyOpen, setWhyOpen] = useState(false);
  const selectedIds = useMemo(() => {
    const val = selections[decision.id];
    if (!val) return [];
    return Array.isArray(val) ? val : [val];
  }, [decision.id, selections]);

  const isMulti = Boolean(decision.multiSelect);

  return (
    <section className="sartorial-card rounded-3xl p-4 space-y-3.5">
      {/* Decision header */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-xl font-semibold text-[#1C1F1D] leading-snug">
            {decision.label}
          </h3>
          {isMulti && (
            <span className="shrink-0 rounded-full bg-[#E9EFEA] px-2.5 py-1 text-[10px] font-semibold text-[#1F3B2C]">
              Meerdere
            </span>
          )}
        </div>

        {/* Expandable "Waarom is dit belangrijk?" */}
        <div className="rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE]/80 overflow-hidden">
          <button
            type="button"
            onClick={() => setWhyOpen((v) => !v)}
            className="min-h-[44px] w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[#1F3B2C]"
            aria-expanded={whyOpen}
          >
            <span className="inline-flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-[#C5A567]" />
              Waarom is dit belangrijk?
            </span>
            {whyOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0 text-[#5C625E]" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0 text-[#5C625E]" />
            )}
          </button>
          <AnimatePresence initial={false}>
            {whyOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="px-3 pb-3 text-xs leading-relaxed text-[#5C625E]">
                  {decision.whyItMatters}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nassau Tailors Bussum Tip */}
        <div className="rounded-2xl border border-[#C5A567]/45 bg-[#F5EFE0]/70 px-3 py-2.5 flex items-start gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A58341] mt-0.5" />
          <div className="text-xs leading-relaxed text-[#3B271C]">
            <span className="font-semibold">Tip voor Nassau Tailors Bussum: </span>
            {decision.nassauTailorsNote}
          </div>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 gap-3">
        {decision.options.map((option) => {
          const isSelected = selectedIds.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectOption(decision.id, option.id, isMulti)}
              className={`group relative w-full text-left rounded-2xl border p-3 transition-all active:scale-[0.99] ${
                isSelected
                  ? 'border-[#1F3B2C] bg-[#FDFBF7] ring-2 ring-[#1F3B2C]/15 shadow-sm'
                  : 'border-[#E5DDD0] bg-[#FDFBF7]/75 hover:border-[#C5A567]'
              }`}
            >
              {/* Recommended & Selected header row */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {option.recommended && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1F3B2C] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#F7F4EE]">
                      <Sun className="h-3 w-3 text-[#C5A567]" />
                      Aanrader voor Toscane
                    </span>
                  )}
                </div>
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                    isSelected
                      ? 'border-[#1F3B2C] bg-[#1F3B2C] text-[#F7F4EE]'
                      : 'border-[#CFC6B8] bg-white'
                  }`}
                >
                  {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                </div>
              </div>

              {/* Visual Diagram / Fabric Swatch */}
              {decision.visualType === 'multi_checkbox' ? (
                <div className="flex items-start gap-3">
                  <OptionVisual decision={decision} option={option} avatarState={avatarState} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#1C1F1D] leading-snug">
                      {option.name}
                    </div>
                    <p className="mt-0.5 text-xs text-[#5C625E] leading-relaxed">
                      {option.shortDesc}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-2.5">
                    <OptionVisual decision={decision} option={option} avatarState={avatarState} />
                  </div>
                  <div className="text-sm font-semibold text-[#1C1F1D] leading-snug">
                    {option.name}
                  </div>
                  <p className="mt-0.5 text-xs text-[#5C625E] leading-relaxed">
                    {option.shortDesc}
                  </p>
                </>
              )}

              {/* Scores row */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <ScoreBar count={option.tuscanyScore} icon="sun" label="Toscane" />
                <ScoreBar count={option.formalityScore} icon="hat" label="Formeel" />
              </div>

              {/* Pros & Cons */}
              <div className="mt-2.5 grid grid-cols-1 gap-1.5 border-t border-[#EFEAE0] pt-2.5 text-[11.5px]">
                {option.pros.map((pro, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-[#1F3B2C]">
                    <span className="mt-0.5 shrink-0 font-bold text-[#2F6A47]">+</span>
                    <span className="leading-snug">{pro}</span>
                  </div>
                ))}
                {option.cons
                  .filter((c) => c.toLowerCase() !== 'geen' && c.toLowerCase() !== 'geen noemenswaardige nadelen')
                  .map((con, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[#7A5440]">
                      <span className="mt-0.5 shrink-0 font-bold text-[#A56442]">−</span>
                      <span className="leading-snug">{con}</span>
                    </div>
                  ))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export const WizardView: React.FC<WizardViewProps> = ({
  selections,
  notes,
  avatarState,
  personalization,
  portraitPhoto,
  onSelectOption,
  onUpdateNote,
  onOpenFullAvatar,
  onUpdatePersonalization,
}) => {
  const visibleCategories = useMemo(() => getVisibleCategories(selections), [selections]);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(visibleCategories[0]?.id || 'foundation');
  const [noteOpen, setNoteOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const stepBarRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // If the current category (e.g., waistcoat) gets hidden when switching to 2-piece, fall back cleanly
  const currentIndex = useMemo(() => {
    const idx = visibleCategories.findIndex((c) => c.id === activeCategoryId);
    return idx >= 0 ? idx : 0;
  }, [visibleCategories, activeCategoryId]);

  const currentCategory = visibleCategories[currentIndex] || visibleCategories[0];

  useEffect(() => {
    if (visibleCategories.every((c) => c.id !== activeCategoryId) && visibleCategories[0]) {
      setActiveCategoryId(visibleCategories[0].id);
    }
  }, [visibleCategories, activeCategoryId]);

  // Auto-scroll active pill into center of horizontal step bar
  useEffect(() => {
    const el = stepBarRef.current?.querySelector(`[data-step-id="${currentCategory.id}"]`);
    if (el && 'scrollIntoView' in el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [currentCategory.id]);

  const scores = useMemo(() => computeSelectionScores(selections), [selections]);

  const goToStep = (idx: number) => {
    if (idx < 0 || idx >= visibleCategories.length) return;
    setActiveCategoryId(visibleCategories[idx].id);
    setNoteOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Horizontal swipe gesture for single-thumb navigation between steps
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0 && currentIndex < visibleCategories.length - 1) {
        goToStep(currentIndex + 1);
      } else if (dx > 0 && currentIndex > 0) {
        goToStep(currentIndex - 1);
      }
    }
  };

  const stepNote = notes[currentCategory.id] || '';

  return (
    <div
      className="mx-auto max-w-2xl pb-44"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Compact Sticky Step Progress & Horizontally Scrollable 1-10 Step Bar */}
      <div className="sticky top-[56px] z-20 border-b border-[#E5DDD0] bg-[#F7F4EE]/95 backdrop-blur-md">
        {/* Progress bar & completed count */}
        <div className="px-4 pt-2.5 pb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#1F3B2C]">
            Stap {currentIndex + 1} van {visibleCategories.length}
            {selections.suit_pieces === 'two_piece' && (
              <span className="ml-1.5 font-normal text-[#5C625E]">(Gilet overgeslagen)</span>
            )}
          </span>
          <span className="text-[#5C625E]">
            {scores.completedCount}/{scores.totalCount} keuzes ingevuld
          </span>
        </div>
        <div className="mx-4 h-1 overflow-hidden rounded-full bg-[#E5DDD0]">
          <motion.div
            className="h-full rounded-full bg-[#1F3B2C]"
            animate={{ width: `${((currentIndex + 1) / visibleCategories.length) * 100}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>

        {/* Horizontal step pills */}
        <div
          ref={stepBarRef}
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-4 py-2.5"
        >
          {visibleCategories.map((cat, idx) => {
            const active = cat.id === currentCategory.id;
            const catCompleted = cat.decisions.every(
              (d) => getSelectedOptions(d, selections).length > 0
            );
            return (
              <button
                key={cat.id}
                data-step-id={cat.id}
                type="button"
                onClick={() => goToStep(idx)}
                className={`min-h-[38px] shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition flex items-center gap-1.5 ${
                  active
                    ? 'border-[#1F3B2C] bg-[#1F3B2C] text-[#F7F4EE] shadow-sm'
                    : 'border-[#E5DDD0] bg-[#FDFBF7] text-[#1C1F1D]'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                    active
                      ? 'bg-[#C5A567] text-[#1C1F1D]'
                      : catCompleted
                      ? 'bg-[#E9EFEA] text-[#1F3B2C]'
                      : 'bg-[#EFEAE0] text-[#5C625E]'
                  }`}
                >
                  {catCompleted && !active ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : cat.step}
                </span>
                <span className="whitespace-nowrap">{cat.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCategory.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.22 }}
          className="px-4 pt-4 space-y-4"
        >
          {/* Category Title */}
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A58341]">
              Stap {currentCategory.step} · Nassau Tailors Keuzegids
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F1D] leading-tight">
              {currentCategory.title}
            </h2>
            <p className="text-sm text-[#5C625E] leading-relaxed">{currentCategory.subtitle}</p>
          </div>

          {/* All decisions in this category */}
          {currentCategory.decisions.map((decision) => (
            <DecisionCard
              key={decision.id}
              decision={decision}
              selections={selections}
              avatarState={avatarState}
              onSelectOption={onSelectOption}
            />
          ))}

          {/* Personal Note / Question for the Tailor */}
          <div className="sartorial-card rounded-3xl p-4">
            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              className="min-h-[44px] w-full flex items-center justify-between text-left"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F3B2C]">
                <MessageSquarePlus className="h-4 w-4 text-[#C5A567]" />
                Eigen notitie / vraag voor de kleermaker
              </span>
              <span className="text-xs font-medium text-[#5C625E]">
                {stepNote.trim() ? 'Ingevuld ✓' : noteOpen ? 'Sluit' : 'Open'}
              </span>
            </button>
            {(noteOpen || stepNote.trim().length > 0) && (
              <div className="mt-2.5">
                <textarea
                  value={stepNote}
                  onChange={(e) => onUpdateNote(currentCategory.id, e.target.value)}
                  rows={3}
                  placeholder={`Bijv. vraag over ${currentCategory.title.toLowerCase()} tijdens de afspraak in Bussum...`}
                  className="w-full rounded-2xl border border-[#DDD4C5] bg-[#F7F4EE] p-3 text-sm text-[#1C1F1D] placeholder:text-[#8E938F] focus:border-[#1F3B2C] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-[#5C625E]">
                  Wordt automatisch offline opgeslagen en direct opgenomen in je Showroom-Dossier.
                </p>
              </div>
            )}
          </div>

          {/* Previous / Next Step Thumb Navigation */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => goToStep(currentIndex - 1)}
              className="min-h-[48px] flex-1 rounded-2xl border border-[#DDD4C5] bg-[#FDFBF7] px-4 text-sm font-semibold text-[#1C1F1D] flex items-center justify-center gap-1.5 disabled:opacity-40 active:scale-[0.98] transition"
            >
              <ChevronLeft className="h-4 w-4" />
              Vorige stap
            </button>
            {currentIndex < visibleCategories.length - 1 ? (
              <button
                type="button"
                onClick={() => goToStep(currentIndex + 1)}
                className="min-h-[48px] flex-1 rounded-2xl bg-[#1F3B2C] px-4 text-sm font-semibold text-[#F7F4EE] flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
              >
                Volgende stap
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenFullAvatar}
                className="min-h-[48px] flex-1 rounded-2xl bg-[#C5A567] px-4 text-sm font-semibold text-[#1C1F1D] flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition"
              >
                Bekijk Totaalbeeld
                <Maximize2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating Collapsible Mini-Preview Bar & Expandable Drawer (iPhone single-thumb accessible) */}
      <div className="no-print fixed left-0 right-0 bottom-nav-offset z-30 mx-auto max-w-2xl px-3 pointer-events-none">
        <div className="pointer-events-auto overflow-hidden rounded-2xl border border-[#1F3B2C]/20 bg-[#1F3B2C] text-[#F7F4EE] shadow-[0_8px_28px_rgba(20,38,28,0.28)]">
          {/* Expandable live preview drawer */}
          <AnimatePresence initial={false}>
            {drawerOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-b border-white/15 bg-[#F7F4EE] text-[#1C1F1D]"
              >
                <div className="p-3 flex items-center gap-3">
                  <div className="h-44 w-28 shrink-0">
                    <GroomAvatar
                      avatar={avatarState}
                      lighting={personalization.lighting}
                      portraitPhoto={portraitPhoto}
                      usePortraitHead={personalization.usePortraitHead}
                      compact
                      className="h-full w-full border border-[#E5DDD0]"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="font-serif text-base font-semibold text-[#1C1F1D]">
                      Live Totaalbeeld
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(
                        [
                          { id: 'full_suit', label: 'Ceremonie' },
                          { id: 'waistcoat_only', label: 'Jasje uit' },
                          { id: 'evening_open_collar', label: 'Feest' },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => onUpdatePersonalization({ poseMode: m.id })}
                          className={`min-h-[34px] rounded-full px-2.5 text-[11px] font-semibold transition ${
                            personalization.poseMode === m.id
                              ? 'bg-[#1F3B2C] text-[#F7F4EE]'
                              : 'bg-[#EFEAE0] text-[#5C625E]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <div className="text-[11px] text-[#5C625E]">
                      ☀️ Toscane {scores.tuscanyAvg}/5 · 🎩 Formeel {scores.formalityAvg}/5
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        onOpenFullAvatar();
                      }}
                      className="min-h-[40px] w-full rounded-xl bg-[#1F3B2C] px-3 text-xs font-semibold text-[#F7F4EE] inline-flex items-center justify-center gap-1.5"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#C5A567]" />
                      Open volledig scherm + Zoom
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Bar */}
          <div className="flex items-center justify-between gap-2 px-3 py-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              className="min-h-[44px] flex-1 flex items-center gap-2.5 text-left"
            >
              <div className="h-10 w-8 shrink-0 overflow-hidden rounded-lg border border-[#C5A567]/60 bg-[#F7F4EE]">
                <GroomAvatar
                  avatar={avatarState}
                  lighting={personalization.lighting}
                  portraitPhoto={portraitPhoto}
                  usePortraitHead={personalization.usePortraitHead}
                  compact
                  className="h-full w-full"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#F7F4EE] truncate">
                  Bekijk totaalbeeld (Live)
                </div>
                <div className="text-[11px] text-[#D8D0C0] truncate">
                  {avatarState.hasWaistcoat ? '3-delig' : '2-delig'} ·{' '}
                  {avatarState.lapelStyle === 'peak' ? 'Peak' : 'Notch'} · ☀️ {scores.tuscanyAvg}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 flex items-center justify-center text-[#C5A567]"
              aria-label={drawerOpen ? 'Sluit preview' : 'Open preview'}
            >
              {drawerOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronUp className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
