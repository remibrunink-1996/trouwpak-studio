import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Download, KeyRound, RotateCcw, Upload, X } from 'lucide-react';

interface SettingsModalProps {
  open: boolean;
  geminiApiKey: string;
  onClose: () => void;
  onSaveGeminiKey: (key: string) => void;
  onExportBackup: () => string;
  onImportBackup: (json: string) => { ok: boolean; error?: string };
  onResetDefaults: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  geminiApiKey,
  onClose,
  onSaveGeminiKey,
  onExportBackup,
  onImportBackup,
  onResetDefaults,
}) => {
  const [keyInput, setKeyInput] = useState(geminiApiKey);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownloadJson = () => {
    const json = onExportBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trouwpak-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('JSON-backup gedownload.');
    setErrorMsg(null);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = onImportBackup(text);
    if (res.ok) {
      setStatusMsg('Backup succesvol hersteld!');
      setErrorMsg(null);
    } else {
      setErrorMsg(res.error || 'Import mislukt.');
      setStatusMsg(null);
    }
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="no-print fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1C1F1D]/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FDFBF7] border border-[#E5DDD0] p-5 pb-safe shadow-2xl space-y-4 max-h-[88dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#1C1F1D]">
                  Instellingen &amp; Offline Backup
                </h2>
                <p className="text-xs text-[#5C625E]">
                  Alle gegevens blijven 100% privé op je eigen apparaat.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Sluit instellingen"
                className="min-h-[44px] min-w-[44px] rounded-full bg-[#EFEAE0] flex items-center justify-center text-[#1C1F1D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* JSON Export / Import */}
            <div className="rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE] p-3.5 space-y-2.5">
              <div className="text-xs font-semibold text-[#1F3B2C]">
                JSON Backup (Keuzes, Notities, Checklist &amp; Foto&apos;s)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="min-h-[44px] rounded-xl bg-[#1F3B2C] px-3 text-xs font-semibold text-[#F7F4EE] inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="h-4 w-4 text-[#C5A567]" />
                  Exporteer JSON
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[44px] rounded-xl border border-[#DDD4C5] bg-white px-3 text-xs font-semibold text-[#1C1F1D] inline-flex items-center justify-center gap-1.5"
                >
                  <Upload className="h-4 w-4 text-[#1F3B2C]" />
                  Importeer JSON
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleFileImport}
              />
            </div>

            {/* Optional Gemini API Key */}
            <div className="rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE] p-3.5 space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#1F3B2C]">
                <KeyRound className="h-3.5 w-3.5 text-[#C5A567]" />
                Optioneel: Eigen Gemini API-Key (AI-portret studio)
              </label>
              <p className="text-[11px] text-[#5C625E] leading-relaxed">
                Wordt uitsluitend in je lokale browser opgeslagen om optioneel direct beelden te
                genereren in de tab Foto / AI-Studio.
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="AIza..."
                  className="min-h-[44px] flex-1 rounded-xl border border-[#DDD4C5] bg-white px-3 text-xs font-mono text-[#1C1F1D]"
                />
                <button
                  type="button"
                  onClick={() => {
                    onSaveGeminiKey(keyInput.trim());
                    setStatusMsg('Gemini API-key lokaal opgeslagen.');
                    setErrorMsg(null);
                  }}
                  className="min-h-[44px] rounded-xl bg-[#1F3B2C] px-3.5 text-xs font-semibold text-[#F7F4EE]"
                >
                  Bewaar
                </button>
              </div>
            </div>

            {/* Reset to defaultSelections */}
            <div className="rounded-2xl border border-[#E5DDD0] bg-[#F7F4EE] p-3.5 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#3B271C]">
                  Aanbevolen Startpunt Herstellen
                </div>
                <div className="text-[11px] text-[#5C625E]">
                  Diep botanisch groen 3-delig, ivoren grenadine das, bruine suède loafers.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setStatusMsg('Hersteld naar het aanbevolen startpunt.');
                  setErrorMsg(null);
                }}
                className="min-h-[44px] shrink-0 rounded-xl border border-[#C5A567] bg-[#F5EFE0] px-3 text-xs font-semibold text-[#3B271C] inline-flex items-center gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            {statusMsg && (
              <div className="rounded-xl bg-[#E9EFEA] border border-[#1F3B2C]/20 px-3 py-2 text-xs font-medium text-[#1F3B2C] flex items-center gap-1.5">
                <Check className="h-4 w-4" />
                {statusMsg}
              </div>
            )}
            {errorMsg && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                {errorMsg}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
