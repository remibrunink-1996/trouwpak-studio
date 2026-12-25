import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckSquare,
  Clock,
  Copy,
  Download,
  MapPin,
  Plus,
  Printer,
  RotateCcw,
  Square,
  Trash2,
  Wallet,
} from 'lucide-react';
import {
  buildWhatsappSummary,
  computeSelectionScores,
  estimateBudgetAndLeadTime,
  getSelectedOptions,
  getVisibleCategories,
  suitCatalog,
} from '../../data/suitData';
import type {
  AvatarPersonalization,
  AvatarState,
  ChecklistItem,
  SelectionState,
  ShowroomPhoto,
} from '../../types/suit';
import { GroomAvatar } from '../avatar/GroomAvatar';

interface DossierViewProps {
  selections: SelectionState;
  notes: Record<string, string>;
  avatarState: AvatarState;
  personalization: AvatarPersonalization;
  portraitPhoto: string | null;
  checklist: ChecklistItem[];
  showroomPhotos: ShowroomPhoto[];
  onToggleChecklist: (id: string) => void;
  onAddChecklist: (text: string) => void;
  onRemoveChecklist: (id: string) => void;
  onOpenSettings: () => void;
  onResetDefaults: () => void;
}

export const DossierView: React.FC<DossierViewProps> = ({
  selections,
  notes,
  avatarState,
  personalization,
  portraitPhoto,
  checklist,
  showroomPhotos,
  onToggleChecklist,
  onAddChecklist,
  onRemoveChecklist,
  onOpenSettings,
  onResetDefaults,
}) => {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [newCheckText, setNewCheckText] = useState('');

  const visibleCategories = useMemo(() => getVisibleCategories(selections), [selections]);
  const budget = useMemo(() => estimateBudgetAndLeadTime(selections), [selections]);
  const scores = useMemo(() => computeSelectionScores(selections), [selections]);

  const checkedCount = checklist.filter((c) => c.checked).length;

  const handleCopySummary = async () => {
    const text = buildWhatsappSummary(selections, notes, checklist);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleAddCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCheckText.trim()) return;
    onAddChecklist(newCheckText);
    setNewCheckText('');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pt-3 pb-28 space-y-4">
      {/* Header & Action Buttons */}
      <div className="sartorial-card rounded-3xl p-4 space-y-4 print-break-avoid">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A58341]">
              Klaar voor Nassau Tailors Bussum
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1F1D] leading-tight">
              Showroom-Dossier 2027
            </h2>
            <div className="flex flex-col gap-0.5 text-xs text-[#5C625E] pt-0.5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#1F3B2C]" />
                {suitCatalog.meta.tailor.name} · {suitCatalog.meta.tailor.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#1F3B2C]" />
                Afspraakdoel: {suitCatalog.meta.tailor.appointmentTarget} · Trouwdatum:{' '}
                {suitCatalog.meta.weddingContext.ceremonyDate}
              </span>
            </div>
          </div>

          <div className="h-28 w-20 shrink-0 overflow-hidden rounded-xl border border-[#DDD4C5]">
            <GroomAvatar
              avatar={avatarState}
              lighting={personalization.lighting}
              portraitPhoto={portraitPhoto}
              usePortraitHead={personalization.usePortraitHead}
              compact
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Action buttons (hidden in print) */}
        <div className="no-print grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[46px] rounded-2xl bg-[#1F3B2C] px-4 text-xs font-semibold text-[#F7F4EE] flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
          >
            <Printer className="h-4 w-4 text-[#C5A567]" />
            Print / Opslaan als A4-PDF
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="min-h-[46px] rounded-2xl border border-[#C5A567] bg-[#F5EFE0] px-4 text-xs font-semibold text-[#3B271C] flex items-center justify-center gap-2 active:scale-[0.98] transition"
          >
            {copiedSummary ? (
              <>
                <Check className="h-4 w-4 text-[#1F3B2C]" />
                Gekopieerd voor WhatsApp!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Kopieer WhatsApp / Notitie
              </>
            )}
          </button>
        </div>

        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-[#EFEAE0] pt-3">
          <button
            type="button"
            onClick={onOpenSettings}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-[#F7F4EE] px-3 text-xs font-medium text-[#1C1F1D]"
          >
            <Download className="h-3.5 w-3.5 text-[#1F3B2C]" />
            JSON Backup Export / Import
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-[#F7F4EE] px-3 text-xs font-medium text-[#3B271C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset naar startpunt
          </button>
        </div>
      </div>

      {/* Budget & Lead-Time Indication */}
      <div className="sartorial-card rounded-3xl p-4 space-y-3 print-break-avoid">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
            Budgetbandbreedte &amp; Levertijd
          </h3>
          <span className="rounded-full bg-[#E9EFEA] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F3B2C]">
            ☀️ {scores.tuscanyAvg}/5 · 🎩 {scores.formalityAvg}/5
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#F7F4EE] border border-[#E5DDD0] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5C625E]">
              <Wallet className="h-3.5 w-3.5 text-[#C5A567]" />
              Richtprijs Maatpak
            </div>
            <div className="mt-1 font-serif text-2xl font-semibold text-[#1F3B2C]">
              €{budget.minEur.toLocaleString('nl-NL')} – €{budget.maxEur.toLocaleString('nl-NL')}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F7F4EE] border border-[#E5DDD0] p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5C625E]">
              <Clock className="h-3.5 w-3.5 text-[#C5A567]" />
              Verwachte Levertijd
            </div>
            <div className="mt-1 text-sm font-semibold text-[#1C1F1D] leading-snug">
              {budget.leadTime}
            </div>
          </div>
        </div>

        <ul className="space-y-1 text-xs text-[#5C625E] pl-1">
          {budget.breakdown.map((line, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-[#C5A567]">•</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Showroom Checklist */}
      <div className="sartorial-card rounded-3xl p-4 space-y-3 print-break-avoid">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
              Showroom-Checklist Bussum
            </h3>
            <p className="text-xs text-[#5C625E]">
              {checkedCount} van {checklist.length} afgevinkt
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          {checklist.map((item) => (
            <div
              key={item.id}
              className={`flex items-start gap-2 rounded-2xl border px-3 py-2.5 transition ${
                item.checked
                  ? 'border-[#E5DDD0] bg-[#EFEAE0]/60 opacity-75'
                  : 'border-[#E5DDD0] bg-[#FDFBF7]'
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleChecklist(item.id)}
                className="min-h-[36px] flex flex-1 items-start gap-2.5 text-left"
              >
                {item.checked ? (
                  <CheckSquare className="h-4 w-4 shrink-0 text-[#1F3B2C] mt-0.5" />
                ) : (
                  <Square className="h-4 w-4 shrink-0 text-[#A58341] mt-0.5" />
                )}
                <span
                  className={`text-xs leading-relaxed ${
                    item.checked ? 'line-through text-[#5C625E]' : 'text-[#1C1F1D]'
                  }`}
                >
                  {item.text}
                </span>
              </button>
              {item.category === 'eigen' && (
                <button
                  type="button"
                  onClick={() => onRemoveChecklist(item.id)}
                  aria-label="Verwijder eigen punt"
                  className="no-print p-1.5 text-[#8E938F] hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Add custom checklist item */}
        <form onSubmit={handleAddCheck} className="no-print flex items-center gap-2 pt-1">
          <input
            type="text"
            value={newCheckText}
            onChange={(e) => setNewCheckText(e.target.value)}
            placeholder="Voeg eigen afspraakpunt toe..."
            className="min-h-[44px] flex-1 rounded-xl border border-[#DDD4C5] bg-[#F7F4EE] px-3 text-xs text-[#1C1F1D] focus:border-[#1F3B2C] focus:outline-none"
          />
          <button
            type="submit"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-[#1F3B2C] text-[#F7F4EE] flex items-center justify-center"
            aria-label="Punt toevoegen"
          >
            <Plus className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Complete Choice Breakdown per Garment */}
      <div className="space-y-3">
        <h3 className="font-serif text-xl font-semibold text-[#1C1F1D] px-1">
          Volledig Specificatieblad per Onderdeel
        </h3>
        {visibleCategories.map((cat) => (
          <div key={cat.id} className="sartorial-card rounded-3xl p-4 space-y-2.5 print-break-avoid">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-2">
              <h4 className="font-serif text-lg font-semibold text-[#1F3B2C]">
                {cat.step}. {cat.title}
              </h4>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A58341]">
                {cat.decisions.length} keuzes
              </span>
            </div>

            <div className="divide-y divide-[#F1ECE2]">
              {cat.decisions.map((dec) => {
                const selected = getSelectedOptions(dec, selections);
                return (
                  <div
                    key={dec.id}
                    className="py-2 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="text-xs text-[#5C625E]">{dec.label}</span>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1F1D] sm:text-right">
                      {selected[0]?.hex && selected[0].hex !== 'transparent' && (
                        <span
                          className="inline-block h-3 w-3 shrink-0 rounded-full border border-black/20"
                          style={{ backgroundColor: selected[0].hex }}
                        />
                      )}
                      <span>
                        {selected.length > 0
                          ? selected.map((s) => s.name).join(' + ')
                          : 'Nog te kiezen'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {notes[cat.id]?.trim() && (
              <div className="rounded-2xl bg-[#F5EFE0]/70 border border-[#C5A567]/40 px-3 py-2 text-xs text-[#3B271C]">
                <span className="font-semibold">Eigen notitie: </span>
                {notes[cat.id].trim()}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Showroom Photos in Dossier if any */}
      {showroomPhotos.length > 0 && (
        <div className="sartorial-card rounded-3xl p-4 space-y-3 print-break-avoid">
          <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
            Opgeslagen Showroom-foto&apos;s ({showroomPhotos.length})
          </h3>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {showroomPhotos.map((p) => (
              <figure
                key={p.id}
                className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE]"
              >
                <img src={p.dataUrl} alt={p.label} className="h-32 w-full object-cover" />
                <figcaption className="px-2 py-1 text-[11px] font-medium text-[#1C1F1D] truncate">
                  {p.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
