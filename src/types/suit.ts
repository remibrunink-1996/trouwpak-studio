// TypeScript interfaces voor de Trouwpak Configurator PWA (Nassau Tailors - Villa Castelletto 2027)
// Exact overgenomen uit inputs/suit_configurator_types.ts + app-uitbreidingen

export interface AvatarState {
  // Persoonlijke uiterlijke kenmerken (aanpasbaar + foto-upload voor AI-versie)
  hairStyle: 'compact_curls' | 'short_textured' | 'classic_sidepart';
  sideburns: 'taper_fade' | 'mid_ear_classic' | 'short_blunt';
  skinTone: string;
  poseMode: 'full_suit' | 'waistcoat_only' | 'evening_open_collar' | 'detail_zoom';

  // Pak & Constructie
  hasWaistcoat: boolean;
  fit: 'tailored' | 'slim' | 'classic';
  drapeStyle: 'structured_natural' | 'relaxed' | 'balanced' | 'sartorial_italian';
  suitColor: string;
  suitShade: string;
  fabricTexture: 'matte_weave' | 'slub_blend' | 'subtle_sheen' | 'linen_crisp';
  pattern: 'solid' | 'herringbone' | 'check';

  // Colbert
  jacketClosure: 'single_2btn' | 'single_3roll2' | 'single_1btn' | 'double_breasted';
  lapelStyle: 'peak' | 'notch';
  lapelWidth: 'slim' | 'classic' | 'wide';
  shoulder: 'soft' | 'structured';
  pockets: 'flap' | 'jetted' | 'patch';
  breastPocket: 'barchetta' | 'straight';
  vents: 'double' | 'single';
  liningColor: string;
  buttonColor: string;

  // Gilet
  waistcoatStyle: 'single' | 'double';
  waistcoatColor: 'match_suit' | string;
  waistcoatLapel: boolean;

  // Pantalon
  hasBelt: boolean;
  sideAdjusters: boolean;
  trouserRise: 'high' | 'mid';
  pleats: 'single' | 'flat';
  trouserCuff: boolean;
  trouserBreak: 'none' | 'slight';

  // Overhemd & Das
  shirtColor: string;
  collar: 'semi_spread' | 'cutaway';
  cuffs: 'single' | 'double';
  neckwearType: 'tie' | 'bowtie' | 'none';
  tieTexture: 'grenadine' | 'shantung' | 'satin';
  tieColor: string;
  pocketSquare: 'ivory_fold' | 'silk_puff' | 'none';
  pocketSquareColor: string;

  // Schoenen & Accessoires
  shoeType: 'loafer' | 'oxford' | 'monk';
  shoeColor: string;
  socks: 'dark_over_calf' | 'no_show';
  watch: 'two_tone_dress' | 'none';
  sunglasses: 'tortoise' | 'gold_wire' | 'none';
  flowerStyle: 'olive_white' | 'single_white' | 'warm_accent' | 'none';
}

export interface DecisionOption {
  id: string;
  name: string;
  shortDesc: string;
  hex?: string;
  accentHex?: string;
  pros: string[];
  cons: string[];
  tuscanyScore: number; // 1-5 geschiktheid voor 17 juni in Toscane
  formalityScore: number; // 1-5 formaliteit
  recommended: boolean;
  avatarPatch: Partial<AvatarState>;
}

export interface Decision {
  id: string;
  label: string;
  whyItMatters: string;
  nassauTailorsNote: string;
  visualType: string;
  multiSelect?: boolean;
  options: DecisionOption[];
}

export interface DecisionCategory {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  icon: string;
  condition?: {
    dependsOn: string;
    equals: string;
  };
  decisions: Decision[];
}

export interface SelectionState {
  [decisionId: string]: string | string[];
}

// Uitgebreide applicatietypes
export interface SuitDataMeta {
  appName: string;
  tailor: {
    name: string;
    location: string;
    website: string;
    leadTimeOwnCollection: string;
    leadTimeCutLength: string;
    appointmentTarget: string;
    millsItalian: string[];
    millsBritish: string[];
  };
  weddingContext: {
    civilDate: string;
    ceremonyDate: string;
    venue: string;
    expectedClimate: string;
    groomProfile: {
      hairStyle: string;
      sideburnsOptions: string[];
      build: string;
      watch: string;
      initialVision: string;
    };
  };
}

export interface SuitCatalog {
  meta: SuitDataMeta;
  defaultSelections: SelectionState;
  categories: DecisionCategory[];
}

export type LightingMode = 'tuscan_sun' | 'golden_hour';
export type ZoomTarget = 'chest' | 'ankle';

export interface AvatarPersonalization {
  hairStyle: AvatarState['hairStyle'];
  sideburns: AvatarState['sideburns'];
  skinTone: string;
  lighting: LightingMode;
  poseMode: AvatarState['poseMode'];
  zoomTarget: ZoomTarget;
  showSunglassesInPreview: boolean;
  usePortraitHead: boolean;
}

export interface SavedVariant {
  id: string;
  name: string;
  createdAt: string;
  selections: SelectionState;
  note?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  category: 'meebrengen' | 'showroom' | 'pasafspraak' | 'eigen';
  checked: boolean;
}

export interface ShowroomPhoto {
  id: string;
  label: string;
  dataUrl: string;
  createdAt: string;
  stepId?: string;
}

export type ActiveTab = 'wizard' | 'avatar' | 'compare' | 'dossier';

export interface StudioBackupPayload {
  version: number;
  exportedAt: string;
  selections: SelectionState;
  notes: Record<string, string>;
  personalization: AvatarPersonalization;
  variants: SavedVariant[];
  checklist: ChecklistItem[];
  portraitPhoto: string | null;
  showroomPhotos: ShowroomPhoto[];
}
