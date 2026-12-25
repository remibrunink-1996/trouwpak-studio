import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Check,
  Copy,
  Glasses,
  Image as ImageIcon,
  RotateCcw,
  Sparkles,
  Sun,
  Sunset,
  Trash2,
  User,
  Wand2,
  ZoomIn,
} from 'lucide-react';
import {
  buildImageGenerationPrompt,
  computeSelectionScores,
  SKIN_TONE_PRESETS,
} from '../../data/suitData';
import type {
  AvatarPersonalization,
  AvatarState,
  SelectionState,
  ShowroomPhoto,
} from '../../types/suit';
import { GroomAvatar } from './GroomAvatar';

interface AvatarStudioViewProps {
  avatarState: AvatarState;
  selections: SelectionState;
  personalization: AvatarPersonalization;
  portraitPhoto: string | null;
  showroomPhotos: ShowroomPhoto[];
  geminiApiKey: string;
  onUpdatePersonalization: (patch: Partial<AvatarPersonalization>) => void;
  onUploadPortrait: (file: File) => Promise<void>;
  onClearPortrait: () => void;
  onAddShowroomPhoto: (file: File, label: string) => Promise<void>;
  onRemoveShowroomPhoto: (id: string) => void;
  onResetDefaults: () => void;
  onOpenSettings: () => void;
}

const POSE_OPTIONS: Array<{
  id: AvatarState['poseMode'];
  label: string;
  sub: string;
}> = [
  { id: 'full_suit', label: 'Ceremonie', sub: 'Compleet pak' },
  { id: 'waistcoat_only', label: 'Diner & Receptie', sub: 'Jasje uit' },
  { id: 'evening_open_collar', label: 'Avondfeest', sub: 'Relaxt open' },
  { id: 'detail_zoom', label: 'Detail-Zoom', sub: 'Close-up' },
];

export const AvatarStudioView: React.FC<AvatarStudioViewProps> = ({
  avatarState,
  selections,
  personalization,
  portraitPhoto,
  showroomPhotos,
  geminiApiKey,
  onUpdatePersonalization,
  onUploadPortrait,
  onClearPortrait,
  onAddShowroomPhoto,
  onRemoveShowroomPhoto,
  onResetDefaults,
  onOpenSettings,
}) => {
  const [subTab, setSubTab] = useState<'avatar' | 'photo_ai'>('avatar');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [aiImageUrl, setAiImageUrl] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const portraitInputRef = useRef<HTMLInputElement>(null);
  const showroomInputRef = useRef<HTMLInputElement>(null);

  const scores = useMemo(() => computeSelectionScores(selections), [selections]);
  const generatedPrompt = useMemo(
    () => buildImageGenerationPrompt(selections, personalization),
    [selections, personalization]
  );

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      setCopiedPrompt(false);
    }
  };

  const handleGenerateAiPortrait = async () => {
    if (!geminiApiKey.trim()) {
      setAiError('Vul eerst optioneel je eigen Gemini API-key in via Instellingen (tandwiel rechtsboven).');
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(
          geminiApiKey.trim()
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: generatedPrompt }],
            parameters: { sampleCount: 1, aspectRatio: '3:4' },
          }),
        }
      );
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `API-fout (${response.status})`);
      }
      const data = await response.json();
      const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
      if (!b64) throw new Error('Geen afbeelding ontvangen van Gemini API.');
      setAiImageUrl(`data:image/png;base64,${b64}`);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Genereren mislukt. Controleer je API-key of kopieer de prompt handmatig.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pt-3 pb-28">
      {/* Sub-tab switcher */}
      <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#EFEAE0] p-1 border border-[#E5DDD0]">
        <button
          type="button"
          onClick={() => setSubTab('avatar')}
          className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'avatar'
              ? 'bg-[#1F3B2C] text-[#F7F4EE] shadow-sm'
              : 'text-[#5C625E] hover:text-[#1C1F1D]'
          }`}
        >
          <User className="h-4 w-4" />
          Geanimeerd Totaalbeeld
        </button>
        <button
          type="button"
          onClick={() => setSubTab('photo_ai')}
          className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
            subTab === 'photo_ai'
              ? 'bg-[#1F3B2C] text-[#F7F4EE] shadow-sm'
              : 'text-[#5C625E] hover:text-[#1C1F1D]'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Foto / AI-Studio
        </button>
      </div>

      <AnimatePresence mode="wait">
        {subTab === 'avatar' ? (
          <motion.div
            key="avatar-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Main Stage Card */}
            <div className="sartorial-card overflow-hidden rounded-3xl p-3">
              {/* Top status strip */}
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#1C1F1D] leading-tight">
                    Mijn Geanimeerde Trouwpak
                  </h2>
                  <p className="text-[11px] text-[#5C625E]">
                    Villa Castelletto · 17 juni 2027 · Live gekoppeld aan {scores.completedCount} keuzes
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdatePersonalization({
                        lighting:
                          personalization.lighting === 'tuscan_sun' ? 'golden_hour' : 'tuscan_sun',
                      })
                    }
                    className="min-h-[40px] flex items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-[#F7F4EE] px-3 text-xs font-medium text-[#1C1F1D] active:scale-95 transition"
                    title="Schakel lichtinval"
                  >
                    {personalization.lighting === 'tuscan_sun' ? (
                      <>
                        <Sun className="h-3.5 w-3.5 text-[#C5A567]" />
                        Middagzon
                      </>
                    ) : (
                      <>
                        <Sunset className="h-3.5 w-3.5 text-[#B56942]" />
                        Gouden uur
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdatePersonalization({
                        showSunglassesInPreview: !personalization.showSunglassesInPreview,
                      })
                    }
                    aria-label="Zonnebril aan of uit"
                    className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full border transition ${
                      personalization.showSunglassesInPreview
                        ? 'border-[#1F3B2C] bg-[#1F3B2C] text-[#F7F4EE]'
                        : 'border-[#E5DDD0] bg-[#F7F4EE] text-[#5C625E]'
                    }`}
                  >
                    <Glasses className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Full-body Interactive Avatar Canvas */}
              <div className="relative mx-auto aspect-[340/560] w-full max-w-[330px]">
                <GroomAvatar
                  avatar={avatarState}
                  lighting={personalization.lighting}
                  zoomTarget={personalization.zoomTarget}
                  portraitPhoto={portraitPhoto}
                  usePortraitHead={personalization.usePortraitHead}
                  className="h-full w-full shadow-inner border border-[#E5DDD0]"
                />

                {/* Detail-Zoom Focus Switcher Overlay */}
                {personalization.poseMode === 'detail_zoom' && (
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[300px] grid grid-cols-2 gap-1 rounded-full bg-[#1C1F1D]/88 p-1 backdrop-blur-md shadow-lg">
                    <button
                      type="button"
                      onClick={() => onUpdatePersonalization({ zoomTarget: 'chest' })}
                      className={`min-h-[36px] rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap transition ${
                        personalization.zoomTarget === 'chest'
                          ? 'bg-[#C5A567] text-[#1C1F1D]'
                          : 'text-[#F7F4EE]'
                      }`}
                    >
                      Borst &amp; Revers
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdatePersonalization({ zoomTarget: 'ankle' })}
                      className={`min-h-[36px] rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap transition ${
                        personalization.zoomTarget === 'ankle'
                          ? 'bg-[#C5A567] text-[#1C1F1D]'
                          : 'text-[#F7F4EE]'
                      }`}
                    >
                      Enkel &amp; Loafers
                    </button>
                  </div>
                )}

                {/* Score Overlay Pills */}
                <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="rounded-full bg-[#FDFBF7]/90 px-2.5 py-1 text-[11px] font-semibold text-[#1F3B2C] shadow-sm backdrop-blur-sm">
                    ☀️ Toscane {scores.tuscanyAvg}/5
                  </span>
                  <span className="rounded-full bg-[#FDFBF7]/90 px-2.5 py-1 text-[11px] font-semibold text-[#3B271C] shadow-sm backdrop-blur-sm">
                    🎩 Formaliteit {scores.formalityAvg}/5
                  </span>
                </div>
              </div>

              {/* 4 Interactive Pose Mode Toggles */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {POSE_OPTIONS.map((pose) => {
                  const active = personalization.poseMode === pose.id;
                  return (
                    <button
                      key={pose.id}
                      type="button"
                      onClick={() => onUpdatePersonalization({ poseMode: pose.id })}
                      className={`min-h-[48px] rounded-2xl border px-2.5 py-2 text-left transition-all active:scale-[0.98] ${
                        active
                          ? 'border-[#1F3B2C] bg-[#1F3B2C] text-[#F7F4EE] shadow-sm'
                          : 'border-[#E5DDD0] bg-[#F7F4EE] text-[#1C1F1D] hover:border-[#C5A567]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold">{pose.label}</span>
                        {pose.id === 'detail_zoom' && <ZoomIn className="h-3.5 w-3.5 opacity-80" />}
                      </div>
                      <div
                        className={`text-[10px] ${
                          active ? 'text-[#E8DFC8]' : 'text-[#5C625E]'
                        }`}
                      >
                        {pose.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal Avatar Controls */}
            <div className="sartorial-card rounded-3xl p-4 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg font-semibold leading-tight text-[#1C1F1D]">
                    Avatar-instellingen
                  </h3>
                  <p className="text-xs text-[#5C625E] leading-snug">
                    Kapsel, bakkebaarden en huidtint
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onResetDefaults}
                  className="min-h-[40px] shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-[#F7F4EE] px-3 text-xs font-medium text-[#3B271C] hover:bg-[#EFEAE0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset startpunt
                </button>
              </div>

              {/* Hair style */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C625E]">
                  Kapsel
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'compact_curls', label: 'Compacte krulcoupe' },
                    { id: 'short_textured', label: 'Kort getextureerd' },
                    { id: 'classic_sidepart', label: 'Klassieke scheiding' },
                  ].map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() =>
                        onUpdatePersonalization({
                          hairStyle: h.id as AvatarState['hairStyle'],
                          usePortraitHead: false,
                        })
                      }
                      className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-medium transition ${
                        personalization.hairStyle === h.id && !personalization.usePortraitHead
                          ? 'border-[#1F3B2C] bg-[#E9EFEA] text-[#1F3B2C] font-semibold'
                          : 'border-[#E5DDD0] bg-[#FDFBF7] text-[#5C625E]'
                      }`}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sideburns */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C625E]">
                  Bakkebaarden
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'taper_fade', label: 'Korte taper fade' },
                    { id: 'mid_ear_classic', label: 'Mid-ear klassiek' },
                    { id: 'short_blunt', label: 'Recht hoog' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        onUpdatePersonalization({
                          sideburns: s.id as AvatarState['sideburns'],
                        })
                      }
                      className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-medium transition ${
                        personalization.sideburns === s.id
                          ? 'border-[#1F3B2C] bg-[#E9EFEA] text-[#1F3B2C] font-semibold'
                          : 'border-[#E5DDD0] bg-[#FDFBF7] text-[#5C625E]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skin tone */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C625E]">
                  Huidtint
                </label>
                <div className="flex items-center gap-2.5">
                  {SKIN_TONE_PRESETS.map((tone) => {
                    const active = personalization.skinTone === tone.hex;
                    return (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => onUpdatePersonalization({ skinTone: tone.hex })}
                        aria-label={tone.label}
                        className={`h-11 w-11 rounded-full border-2 transition flex items-center justify-center ${
                          active ? 'border-[#1F3B2C] scale-110 shadow' : 'border-[#E5DDD0]'
                        }`}
                        style={{ backgroundColor: tone.hex }}
                      >
                        {active && <Check className="h-4 w-4 text-[#1C1F1D]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="photo-ai-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* 1. Own Portrait Upload */}
            <div className="sartorial-card rounded-3xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
                    1. Eigen Portretfoto op de Avatar
                  </h3>
                  <p className="text-xs text-[#5C625E] leading-relaxed">
                    Upload een portretfoto (wordt alleen lokaal op je iPhone in{' '}
                    <code className="text-[11px]">localStorage</code> opgeslagen) om direct als hoofd
                    op de geanimeerde avatar of als referentie te gebruiken.
                  </p>
                </div>
              </div>

              <input
                ref={portraitInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) await onUploadPortrait(file);
                  e.target.value = '';
                }}
              />

              <div className="flex flex-wrap items-center gap-3">
                {portraitPhoto ? (
                  <div className="flex items-center gap-3 w-full rounded-2xl bg-[#F7F4EE] p-3 border border-[#E5DDD0]">
                    <img
                      src={portraitPhoto}
                      alt="Eigen portret"
                      className="h-16 w-16 rounded-full object-cover border-2 border-[#C5A567]"
                    />
                    <div className="flex-1 min-w-0">
                      <label className="flex items-center gap-2 text-xs font-semibold text-[#1C1F1D] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={personalization.usePortraitHead}
                          onChange={(e) =>
                            onUpdatePersonalization({ usePortraitHead: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#1F3B2C]"
                        />
                        Toon foto op geanimeerde avatar
                      </label>
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => portraitInputRef.current?.click()}
                          className="min-h-[36px] rounded-xl border border-[#E5DDD0] bg-white px-3 text-xs font-medium text-[#1C1F1D]"
                        >
                          Vervang foto
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onClearPortrait();
                            onUpdatePersonalization({ usePortraitHead: false });
                          }}
                          className="min-h-[36px] rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-medium text-red-700 inline-flex items-center gap-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Verwijder
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => portraitInputRef.current?.click()}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-dashed border-[#C5A567] bg-[#F7F4EE] px-4 py-3 text-sm font-semibold text-[#1F3B2C] flex items-center justify-center gap-2 hover:bg-[#F3ECD9]/50 transition"
                  >
                    <Camera className="h-4 w-4" />
                    Upload eigen portretfoto (offline opgeslagen)
                  </button>
                )}
              </div>
            </div>

            {/* 2. Exact AI Image Prompt & Direct Gemini Generation */}
            <div className="sartorial-card rounded-3xl p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
                    2. AI-Portret Prompt &amp; Direct Genereren
                  </h3>
                  <p className="text-xs text-[#5C625E] leading-relaxed">
                    Automatisch samengesteld uit al je huidige pak-keuzes, fysieke kenmerken en
                    Villa Castelletto. Kopieer met één tik voor Gemini / Midjourney of genereer direct.
                  </p>
                </div>
              </div>

              <div className="max-h-44 overflow-y-auto rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE] p-3 text-xs font-mono leading-relaxed text-[#1C1F1D]">
                {generatedPrompt}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="min-h-[46px] rounded-2xl bg-[#1F3B2C] px-4 py-2.5 text-xs font-semibold text-[#F7F4EE] flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="h-4 w-4 text-[#C5A567]" />
                      Prompt gekopieerd!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Kopieer exacte beeldprompt
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleGenerateAiPortrait}
                  className="min-h-[46px] rounded-2xl border border-[#C5A567] bg-[#F5EFE0] px-4 py-2.5 text-xs font-semibold text-[#3B271C] flex items-center justify-center gap-2 active:scale-[0.98] transition disabled:opacity-60"
                >
                  <Wand2 className="h-4 w-4" />
                  {aiLoading ? 'Bezig met genereren...' : 'Genereer met Gemini API'}
                </button>
              </div>

              {!geminiApiKey && (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="text-xs font-medium text-[#1F3B2C] underline underline-offset-2"
                >
                  Optioneel: eigen Gemini API-key instellen →
                </button>
              )}

              {aiError && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                  {aiError}
                </div>
              )}

              {aiImageUrl && (
                <div className="overflow-hidden rounded-2xl border border-[#C5A567] bg-[#1C1F1D]">
                  <img src={aiImageUrl} alt="AI gegenereerd trouwpak portret" className="w-full h-auto" />
                </div>
              )}
            </div>

            {/* 3. Showroom Swatch & Fitting Photos (Offline) */}
            <div className="sartorial-card rounded-3xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1F1D]">
                    3. Showroom-foto&apos;s (Bussum)
                  </h3>
                  <p className="text-xs text-[#5C625E]">
                    Bewaar foto&apos;s van stofstalen bij daglicht of je pasafspraak offline.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => showroomInputRef.current?.click()}
                  className="min-h-[44px] rounded-xl bg-[#E9EFEA] px-3 text-xs font-semibold text-[#1F3B2C] inline-flex items-center gap-1.5"
                >
                  <ImageIcon className="h-4 w-4" />
                  Toevoegen
                </button>
              </div>

              <input
                ref={showroomInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    await onAddShowroomPhoto(file, `Showroom ${showroomPhotos.length + 1}`);
                  }
                  e.target.value = '';
                }}
              />

              {showroomPhotos.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {showroomPhotos.map((photo) => (
                    <div
                      key={photo.id}
                      className="relative overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE]"
                    >
                      <img
                        src={photo.dataUrl}
                        alt={photo.label}
                        className="h-32 w-full object-cover"
                      />
                      <div className="flex items-center justify-between px-2.5 py-1.5">
                        <span className="truncate text-[11px] font-medium text-[#1C1F1D]">
                          {photo.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveShowroomPhoto(photo.id)}
                          aria-label="Verwijder foto"
                          className="p-1 text-[#5C625E] hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE] p-4 text-center text-xs text-[#5C625E]">
                  Nog geen showroom-foto&apos;s opgeslagen. Ideaal om tijdens je afspraak op 13 feb 2027
                  stalen naast elkaar te bewaren.
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
