import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  computeAvatarState,
  DEFAULT_CHECKLIST,
  DEFAULT_PERSONALIZATION,
  INITIAL_VARIANTS,
  suitCatalog,
} from '../data/suitData';
import type {
  AvatarPersonalization,
  ChecklistItem,
  SavedVariant,
  SelectionState,
  ShowroomPhoto,
  StudioBackupPayload,
} from '../types/suit';

const STORAGE_KEYS = {
  selections: 'trouwpak_studio_selections_v1',
  notes: 'trouwpak_studio_notes_v1',
  personalization: 'trouwpak_studio_personalization_v1',
  variants: 'trouwpak_studio_variants_v1',
  checklist: 'trouwpak_studio_checklist_v1',
  portraitPhoto: 'trouwpak_studio_portrait_v1',
  showroomPhotos: 'trouwpak_studio_photos_v1',
  geminiApiKey: 'trouwpak_studio_gemini_key_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded — fail gracefully offline
  }
}

export async function compressImageFile(file: File, maxDim = 720, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Kon foto niet inlezen.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ongeldig afbeeldingsformaat.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function useStudioStore() {
  const [selections, setSelections] = useState<SelectionState>(() => ({
    ...suitCatalog.defaultSelections,
    ...readStorage<SelectionState>(STORAGE_KEYS.selections, {}),
  }));

  const [notes, setNotes] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.notes, {})
  );

  const [personalization, setPersonalization] = useState<AvatarPersonalization>(() => ({
    ...DEFAULT_PERSONALIZATION,
    ...readStorage<Partial<AvatarPersonalization>>(STORAGE_KEYS.personalization, {}),
  }));

  const [variants, setVariants] = useState<SavedVariant[]>(() =>
    readStorage<SavedVariant[]>(STORAGE_KEYS.variants, INITIAL_VARIANTS)
  );

  const [checklist, setChecklist] = useState<ChecklistItem[]>(() =>
    readStorage<ChecklistItem[]>(STORAGE_KEYS.checklist, DEFAULT_CHECKLIST)
  );

  const [portraitPhoto, setPortraitPhoto] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.portraitPhoto, null)
  );

  const [showroomPhotos, setShowroomPhotos] = useState<ShowroomPhoto[]>(() =>
    readStorage<ShowroomPhoto[]>(STORAGE_KEYS.showroomPhotos, [])
  );

  const [geminiApiKey, setGeminiApiKey] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.geminiApiKey, '')
  );

  useEffect(() => writeStorage(STORAGE_KEYS.selections, selections), [selections]);
  useEffect(() => writeStorage(STORAGE_KEYS.notes, notes), [notes]);
  useEffect(() => writeStorage(STORAGE_KEYS.personalization, personalization), [personalization]);
  useEffect(() => writeStorage(STORAGE_KEYS.variants, variants), [variants]);
  useEffect(() => writeStorage(STORAGE_KEYS.checklist, checklist), [checklist]);
  useEffect(() => writeStorage(STORAGE_KEYS.portraitPhoto, portraitPhoto), [portraitPhoto]);
  useEffect(() => writeStorage(STORAGE_KEYS.showroomPhotos, showroomPhotos), [showroomPhotos]);
  useEffect(() => writeStorage(STORAGE_KEYS.geminiApiKey, geminiApiKey), [geminiApiKey]);

  const avatarState = useMemo(
    () => computeAvatarState(selections, personalization),
    [selections, personalization]
  );

  const selectOption = useCallback((decisionId: string, optionId: string, multiSelect?: boolean) => {
    setSelections((prev) => {
      const next = { ...prev };
      if (multiSelect) {
        const current = Array.isArray(prev[decisionId]) ? (prev[decisionId] as string[]) : [];
        next[decisionId] = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId];
      } else {
        next[decisionId] = optionId;
        // Smart sync between trouser_waistband and belt_choice
        if (decisionId === 'trouser_waistband') {
          next.belt_choice =
            optionId === 'side_adjusters' ? 'no_belt_side_adjusters' : 'matching_suede_belt';
        } else if (decisionId === 'belt_choice') {
          next.trouser_waistband =
            optionId === 'no_belt_side_adjusters' ? 'side_adjusters' : 'belt_loops';
        }
      }
      return next;
    });
  }, []);

  const updateNote = useCallback((key: string, text: string) => {
    setNotes((prev) => ({ ...prev, [key]: text }));
  }, []);

  const updatePersonalization = useCallback((patch: Partial<AvatarPersonalization>) => {
    setPersonalization((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetToRecommended = useCallback(() => {
    setSelections({ ...suitCatalog.defaultSelections });
    setPersonalization((prev) => ({
      ...DEFAULT_PERSONALIZATION,
      usePortraitHead: prev.usePortraitHead,
    }));
  }, []);

  const saveVariant = useCallback(
    (name: string, note?: string) => {
      const cleanName = name.trim() || `Variant ${variants.length + 1}`;
      setVariants((prev) => {
        const trimmed = prev.slice(0, 2); // Keep max 3 variants
        return [
          {
            id: `var_${Date.now()}`,
            name: cleanName,
            createdAt: new Date().toISOString(),
            selections: { ...selections },
            note: note?.trim() || undefined,
          },
          ...trimmed,
        ];
      });
    },
    [selections, variants.length]
  );

  const loadVariant = useCallback((variant: SavedVariant) => {
    setSelections({ ...suitCatalog.defaultSelections, ...variant.selections });
  }, []);

  const deleteVariant = useCallback((id: string) => {
    setVariants((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  }, []);

  const addChecklistItem = useCallback((text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setChecklist((prev) => [
      ...prev,
      { id: `chk_custom_${Date.now()}`, text: clean, category: 'eigen', checked: false },
    ]);
  }, []);

  const removeChecklistItem = useCallback((id: string) => {
    setChecklist((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addShowroomPhoto = useCallback(async (file: File, label: string, stepId?: string) => {
    const dataUrl = await compressImageFile(file, 800, 0.75);
    const newPhoto: ShowroomPhoto = {
      id: `photo_${Date.now()}`,
      label: label.trim() || file.name.replace(/\.[^.]+$/, ''),
      dataUrl,
      createdAt: new Date().toISOString(),
      stepId,
    };
    setShowroomPhotos((prev) => [newPhoto, ...prev].slice(0, 12));
  }, []);

  const removeShowroomPhoto = useCallback((id: string) => {
    setShowroomPhotos((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const uploadPortraitPhoto = useCallback(async (file: File) => {
    const dataUrl = await compressImageFile(file, 540, 0.8);
    setPortraitPhoto(dataUrl);
    setPersonalization((prev) => ({ ...prev, usePortraitHead: true }));
  }, []);

  const exportBackupJson = useCallback((): string => {
    const payload: StudioBackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      selections,
      notes,
      personalization,
      variants,
      checklist,
      portraitPhoto,
      showroomPhotos,
    };
    return JSON.stringify(payload, null, 2);
  }, [selections, notes, personalization, variants, checklist, portraitPhoto, showroomPhotos]);

  const importBackupJson = useCallback((jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<StudioBackupPayload>;
      if (!parsed || typeof parsed !== 'object' || !parsed.selections) {
        return { ok: false, error: 'Ongeldig backup-bestand: geen keuzes gevonden.' };
      }
      setSelections({ ...suitCatalog.defaultSelections, ...parsed.selections });
      if (parsed.notes) setNotes(parsed.notes);
      if (parsed.personalization) {
        setPersonalization({ ...DEFAULT_PERSONALIZATION, ...parsed.personalization });
      }
      if (Array.isArray(parsed.variants)) setVariants(parsed.variants.slice(0, 3));
      if (Array.isArray(parsed.checklist)) setChecklist(parsed.checklist);
      if (parsed.portraitPhoto !== undefined) setPortraitPhoto(parsed.portraitPhoto);
      if (Array.isArray(parsed.showroomPhotos)) setShowroomPhotos(parsed.showroomPhotos);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Kon JSON niet lezen. Controleer het bestand.' };
    }
  }, []);

  return {
    selections,
    notes,
    personalization,
    avatarState,
    variants,
    checklist,
    portraitPhoto,
    showroomPhotos,
    geminiApiKey,
    selectOption,
    updateNote,
    updatePersonalization,
    resetToRecommended,
    saveVariant,
    loadVariant,
    deleteVariant,
    toggleChecklistItem,
    addChecklistItem,
    removeChecklistItem,
    addShowroomPhoto,
    removeShowroomPhoto,
    uploadPortraitPhoto,
    setPortraitPhoto,
    setGeminiApiKey,
    exportBackupJson,
    importBackupJson,
  };
}
