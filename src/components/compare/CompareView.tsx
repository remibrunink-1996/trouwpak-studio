import React, { useMemo, useState } from 'react';
import { ArrowRightLeft, BookmarkPlus, Check, Trash2 } from 'lucide-react';
import {
  computeAvatarState,
  computeSelectionScores,
  estimateBudgetAndLeadTime,
  getAllDecisions,
  getSelectedOptions,
} from '../../data/suitData';
import type { AvatarPersonalization, SavedVariant, SelectionState } from '../../types/suit';
import { GroomAvatar } from '../avatar/GroomAvatar';

interface CompareViewProps {
  selections: SelectionState;
  personalization: AvatarPersonalization;
  portraitPhoto: string | null;
  variants: SavedVariant[];
  onSaveVariant: (name: string, note?: string) => void;
  onLoadVariant: (variant: SavedVariant) => void;
  onDeleteVariant: (id: string) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  selections,
  personalization,
  portraitPhoto,
  variants,
  onSaveVariant,
  onLoadVariant,
  onDeleteVariant,
}) => {
  const [newName, setNewName] = useState('');
  const [newNote, setNewNote] = useState('');
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [comparePose, setComparePose] = useState<'full_suit' | 'waistcoat_only'>('full_suit');

  const allDecisions = useMemo(() => getAllDecisions(), []);

  // Build comparison list: saved variants (up to 3) or current + saved
  const displayedVariants = useMemo(() => variants.slice(0, 3), [variants]);

  const differences = useMemo(() => {
    if (displayedVariants.length < 2) return [];
    return allDecisions.filter(({ decision }) => {
      const vals = displayedVariants.map((v) => {
        const opts = getSelectedOptions(decision, v.selections);
        return opts.map((o) => o.id).sort().join(',');
      });
      return new Set(vals).size > 1;
    });
  }, [allDecisions, displayedVariants]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const fallbackName = `Optie ${String.fromCharCode(65 + (variants.length % 3))}: ${
      selections.suit_pieces === 'three_piece' ? '3-delig' : '2-delig'
    } ${selections.lapel_style === 'peak_lapel' ? 'Peak' : 'Notch'}`;
    onSaveVariant(newName.trim() || fallbackName, newNote);
    setNewName('');
    setNewNote('');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pt-3 pb-28 space-y-4">
      <div className="space-y-1">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A58341]">
          A/B/C Vergelijkingsstudio
        </div>
        <h2 className="font-serif text-2xl font-semibold text-[#1C1F1D]">
          Varianten Naast Elkaar
        </h2>
        <p className="text-xs text-[#5C625E] leading-relaxed">
          Bewaar tot 3 samenstellingen (bijv. 3-delig Peak vs. 2-delig Notch) en vergelijk direct
          het silhouet, de sfeer en alle afwijkende details.
        </p>
      </div>

      {/* Save Current Configuration Card */}
      <form onSubmit={handleSave} className="sartorial-card rounded-3xl p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1F3B2C]">
          <BookmarkPlus className="h-4 w-4 text-[#C5A567]" />
          Sla huidige pakkeuze op als variant (max. 3)
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Naam (bijv. Optie C: Smaragd + DB Gilet)"
            className="min-h-[44px] rounded-xl border border-[#DDD4C5] bg-[#F7F4EE] px-3 text-xs text-[#1C1F1D] focus:border-[#1F3B2C] focus:outline-none"
          />
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Korte notitie (optioneel)"
            className="min-h-[44px] rounded-xl border border-[#DDD4C5] bg-[#F7F4EE] px-3 text-xs text-[#1C1F1D] focus:border-[#1F3B2C] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="min-h-[46px] w-full rounded-2xl bg-[#1F3B2C] px-4 text-xs font-semibold text-[#F7F4EE] shadow-sm active:scale-[0.98] transition"
        >
          Bewaar huidige samenstelling in vergelijker
        </button>
      </form>

      {/* Pose toggle for side-by-side avatars */}
      {displayedVariants.length > 0 && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#5C625E]">Weergave naast elkaar:</span>
          <div className="inline-flex rounded-full bg-[#EFEAE0] p-1 border border-[#E5DDD0]">
            <button
              type="button"
              onClick={() => setComparePose('full_suit')}
              className={`min-h-[34px] rounded-full px-3 text-xs font-semibold transition ${
                comparePose === 'full_suit' ? 'bg-[#1F3B2C] text-[#F7F4EE]' : 'text-[#5C625E]'
              }`}
            >
              Met colbert
            </button>
            <button
              type="button"
              onClick={() => setComparePose('waistcoat_only')}
              className={`min-h-[34px] rounded-full px-3 text-xs font-semibold transition ${
                comparePose === 'waistcoat_only' ? 'bg-[#1F3B2C] text-[#F7F4EE]' : 'text-[#5C625E]'
              }`}
            >
              Jasje uit
            </button>
          </div>
        </div>
      )}

      {/* Side-by-side Visual Avatar Cards */}
      {displayedVariants.length > 0 ? (
        <div
          className={`grid gap-3 ${
            displayedVariants.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
          }`}
        >
          {displayedVariants.map((variant) => {
            const vAvatar = computeAvatarState(variant.selections, {
              ...personalization,
              poseMode: comparePose,
            });
            const vScores = computeSelectionScores(variant.selections);
            const vBudget = estimateBudgetAndLeadTime(variant.selections);
            const isJustLoaded = loadedId === variant.id;

            return (
              <div
                key={variant.id}
                className="sartorial-card rounded-3xl p-3 flex flex-col justify-between space-y-2.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-1 mb-2">
                    <h3 className="font-serif text-base font-semibold text-[#1C1F1D] leading-tight">
                      {variant.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onDeleteVariant(variant.id)}
                      aria-label={`Verwijder ${variant.name}`}
                      className="p-1.5 text-[#8E938F] hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="aspect-[340/560] w-full">
                    <GroomAvatar
                      avatar={vAvatar}
                      lighting={personalization.lighting}
                      portraitPhoto={portraitPhoto}
                      usePortraitHead={personalization.usePortraitHead}
                      compact
                      className="h-full w-full border border-[#E5DDD0]"
                    />
                  </div>

                  <div className="mt-2.5 space-y-1 text-[11px]">
                    <div className="flex items-center justify-between text-[#1F3B2C] font-semibold">
                      <span>☀️ {vScores.tuscanyAvg}/5</span>
                      <span>🎩 {vScores.formalityAvg}/5</span>
                    </div>
                    <div className="text-[#3B271C] font-medium">
                      €{vBudget.minEur.toLocaleString('nl-NL')} – €
                      {vBudget.maxEur.toLocaleString('nl-NL')}
                    </div>
                    {variant.note && (
                      <p className="text-[#5C625E] leading-snug line-clamp-2">{variant.note}</p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onLoadVariant(variant);
                    setLoadedId(variant.id);
                    setTimeout(() => setLoadedId(null), 1800);
                  }}
                  className={`min-h-[42px] w-full rounded-xl px-2.5 text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
                    isJustLoaded
                      ? 'bg-[#2C523D] text-[#F7F4EE]'
                      : 'bg-[#E9EFEA] text-[#1F3B2C] hover:bg-[#DCE7DF]'
                  }`}
                >
                  {isJustLoaded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Actief gezet!
                    </>
                  ) : (
                    'Activeer variant'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="sartorial-card rounded-3xl p-6 text-center text-xs text-[#5C625E]">
          Nog geen opgeslagen varianten. Sla je eerste configuratie hierboven op.
        </div>
      )}

      {/* Highlighted Differences Table */}
      {displayedVariants.length >= 2 && (
        <div className="sartorial-card rounded-3xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="h-4 w-4 text-[#C5A567]" />
            <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
              Belangrijkste Verschillen ({differences.length})
            </h3>
          </div>

          {differences.length === 0 ? (
            <p className="text-xs text-[#5C625E]">
              Deze varianten hebben momenteel exact dezelfde keuzes. Pas een paar opties aan in de
              wizard en sla een nieuwe variant op.
            </p>
          ) : (
            <div className="divide-y divide-[#EFEAE0]">
              {differences.map(({ decision }) => (
                <div key={decision.id} className="py-2.5 space-y-1.5">
                  <div className="text-xs font-semibold text-[#1F3B2C]">{decision.label}</div>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {displayedVariants.map((v) => {
                      const opts = getSelectedOptions(decision, v.selections);
                      return (
                        <div
                          key={v.id}
                          className="rounded-xl bg-[#F7F4EE] px-2.5 py-1.5 border border-[#E5DDD0]"
                        >
                          <div className="text-[10px] font-semibold uppercase tracking-wider text-[#A58341] truncate">
                            {v.name}
                          </div>
                          <div className="text-xs text-[#1C1F1D] font-medium">
                            {opts.length > 0 ? opts.map((o) => o.name).join(' + ') : 'Niet van toepassing'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
