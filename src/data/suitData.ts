import rawData from './trouwpak_opties_nassau_tailors.json';
import type {
  AvatarPersonalization,
  AvatarState,
  ChecklistItem,
  Decision,
  DecisionCategory,
  DecisionOption,
  SavedVariant,
  SelectionState,
  SuitCatalog,
} from '../types/suit';

export const suitCatalog = rawData as SuitCatalog;

export const DEFAULT_PERSONALIZATION: AvatarPersonalization = {
  hairStyle: 'compact_curls',
  sideburns: 'taper_fade',
  skinTone: '#D9A784',
  lighting: 'tuscan_sun',
  poseMode: 'full_suit',
  zoomTarget: 'chest',
  showSunglassesInPreview: false,
  usePortraitHead: false,
};

export const SKIN_TONE_PRESETS = [
  { id: 'fair', label: 'Licht', hex: '#ECC3A6' },
  { id: 'warm_light', label: 'Zongebruind licht', hex: '#D9A784' },
  { id: 'mediterranean', label: 'Mediterraans', hex: '#C48D69' },
  { id: 'deep_tan', label: 'Diep warm', hex: '#9D6B4B' },
  { id: 'rich', label: 'Donker', hex: '#6E4630' },
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk_tissot',
    text: 'Tissot Le Locle Powermatic 80 horloge om voor extra 1 cm ruimte in linkermanchet',
    category: 'meebrengen',
    checked: false,
  },
  {
    id: 'chk_dress_swatch',
    text: 'Kleurstaal trouwjurk (of referentie via vertrouwenspersoon) checken naast ivoren overhemd',
    category: 'meebrengen',
    checked: false,
  },
  {
    id: 'chk_daylight',
    text: 'Groene stofstalen bij daglicht bij het raam bekijken (binnen oogt diepgroen veel donkerder)',
    category: 'showroom',
    checked: false,
  },
  {
    id: 'chk_high_twist',
    text: 'Gericht vragen naar High-Twist / Tropical Wool (240–270 g/m², VBC / Loro Piana / Zegna)',
    category: 'showroom',
    checked: false,
  },
  {
    id: 'chk_flower_loop',
    text: 'Open reversknoopsgat + zijden bloemenlusje aan de achterzijde van het linker revers aanvragen',
    category: 'showroom',
    checked: false,
  },
  {
    id: 'chk_lining_bemberg',
    text: 'Half-gevoerd (buggy lining) in ademende Cupro/Bemberg bevestigen voor Toscaanse hitte',
    category: 'showroom',
    checked: false,
  },
  {
    id: 'chk_second_shirt',
    text: 'Overwegen om 2 identieke maatoverhemden te bestellen (opfrissen voor het avondfeest)',
    category: 'showroom',
    checked: false,
  },
  {
    id: 'chk_shoes_fitting',
    text: 'Ingelopen donkerbruine suède loafers meenemen bij de pasafspraak voor exacte no-break lengte',
    category: 'pasafspraak',
    checked: false,
  },
  {
    id: 'chk_pleat_test',
    text: 'Zit-, loop- en danstest doen (Quickstep/Jive!) op schoudervrijheid en bovenbeenruimte',
    category: 'pasafspraak',
    checked: false,
  },
  {
    id: 'chk_suede_spray',
    text: 'Suède loafers vóór vertrek inspuiten tegen Toscaans grindstof en rode wijn',
    category: 'pasafspraak',
    checked: false,
  },
];

export const INITIAL_VARIANTS: SavedVariant[] = [
  {
    id: 'var_preferred',
    name: 'Optie A: Botanisch 3-delig + Peak Lapel',
    createdAt: '2026-12-25T10:00:00.000Z',
    selections: { ...suitCatalog.defaultSelections },
    note: 'Huidige voorkeur — maximale bruidegom-allure in Toscane.',
  },
  {
    id: 'var_breezy_2pc',
    name: 'Optie B: Luchtig 2-delig + Notch Lapel',
    createdAt: '2026-12-25T10:05:00.000Z',
    selections: {
      ...suitCatalog.defaultSelections,
      suit_pieces: 'two_piece',
      construction: 'half_canvas',
      lapel_style: 'notch_lapel',
      fabric_color: 'olive_sage_green',
      trouser_cuff: 'plain_hem',
    },
    note: 'Extra koel en makkelijk zakelijk na te dragen.',
  },
];

export function getVisibleCategories(selections: SelectionState): DecisionCategory[] {
  return suitCatalog.categories.filter((cat) => {
    if (!cat.condition) return true;
    const val = selections[cat.condition.dependsOn];
    return val === cat.condition.equals;
  });
}

export function getAllDecisions(): Array<{ category: DecisionCategory; decision: Decision }> {
  const result: Array<{ category: DecisionCategory; decision: Decision }> = [];
  for (const category of suitCatalog.categories) {
    for (const decision of category.decisions) {
      result.push({ category, decision });
    }
  }
  return result;
}

export function getSelectedOptions(
  decision: Decision,
  selections: SelectionState
): DecisionOption[] {
  const value = selections[decision.id];
  if (!value) return [];
  if (Array.isArray(value)) {
    return decision.options.filter((opt) => value.includes(opt.id));
  }
  const found = decision.options.find((opt) => opt.id === value);
  return found ? [found] : [];
}

export function computeAvatarState(
  selections: SelectionState,
  personalization: AvatarPersonalization
): AvatarState {
  const base: AvatarState = {
    hairStyle: personalization.hairStyle,
    sideburns: personalization.sideburns,
    skinTone: personalization.skinTone,
    poseMode: personalization.poseMode,
    hasWaistcoat: true,
    fit: 'tailored',
    drapeStyle: 'structured_natural',
    suitColor: '#1F3B2C',
    suitShade: '#15291E',
    fabricTexture: 'matte_weave',
    pattern: 'solid',
    jacketClosure: 'single_2btn',
    lapelStyle: 'peak',
    lapelWidth: 'classic',
    shoulder: 'soft',
    pockets: 'flap',
    breastPocket: 'barchetta',
    vents: 'double',
    liningColor: '#2A543E',
    buttonColor: '#4A3222',
    waistcoatStyle: 'single',
    waistcoatColor: 'match_suit',
    waistcoatLapel: false,
    hasBelt: false,
    sideAdjusters: true,
    trouserRise: 'high',
    pleats: 'single',
    trouserCuff: true,
    trouserBreak: 'none',
    shirtColor: '#FAF6EE',
    collar: 'semi_spread',
    cuffs: 'single',
    neckwearType: 'tie',
    tieTexture: 'grenadine',
    tieColor: '#EAE0C8',
    pocketSquare: 'ivory_fold',
    pocketSquareColor: '#FAF6EE',
    shoeType: 'loafer',
    shoeColor: '#3B271C',
    socks: 'dark_over_calf',
    watch: 'two_tone_dress',
    sunglasses: 'tortoise',
    flowerStyle: 'olive_white',
  };

  for (const cat of suitCatalog.categories) {
    if (cat.condition) {
      if (selections[cat.condition.dependsOn] !== cat.condition.equals) {
        continue;
      }
    }
    for (const decision of cat.decisions) {
      const selectedOpts = getSelectedOptions(decision, selections);
      for (const opt of selectedOpts) {
        Object.assign(base, opt.avatarPatch);
      }
    }
  }

  // Ensure consistency between suit_pieces and waistcoat
  if (selections.suit_pieces === 'two_piece') {
    base.hasWaistcoat = false;
  }

  // Ensure trouser_waistband and belt_choice reflect latest intent
  if (selections.trouser_waistband === 'side_adjusters' && selections.belt_choice === 'no_belt_side_adjusters') {
    base.hasBelt = false;
    base.sideAdjusters = true;
  } else if (selections.trouser_waistband === 'belt_loops' || selections.belt_choice === 'matching_suede_belt') {
    base.hasBelt = true;
  }

  if (!personalization.showSunglassesInPreview) {
    base.sunglasses = 'none';
  }

  return base;
}

export function computeSelectionScores(selections: SelectionState): {
  tuscanyAvg: number;
  formalityAvg: number;
  completedCount: number;
  totalCount: number;
  recommendedCount: number;
} {
  const visible = getVisibleCategories(selections);
  let tuscanySum = 0;
  let formalitySum = 0;
  let scoredCount = 0;
  let completedCount = 0;
  let totalCount = 0;
  let recommendedCount = 0;

  for (const cat of visible) {
    for (const dec of cat.decisions) {
      totalCount += 1;
      const opts = getSelectedOptions(dec, selections);
      if (opts.length > 0) {
        completedCount += 1;
        const primary = opts[0];
        tuscanySum += primary.tuscanyScore;
        formalitySum += primary.formalityScore;
        scoredCount += 1;
        if (primary.recommended) recommendedCount += 1;
      }
    }
  }

  return {
    tuscanyAvg: scoredCount > 0 ? Number((tuscanySum / scoredCount).toFixed(1)) : 5,
    formalityAvg: scoredCount > 0 ? Number((formalitySum / scoredCount).toFixed(1)) : 5,
    completedCount,
    totalCount,
    recommendedCount,
  };
}

export function estimateBudgetAndLeadTime(selections: SelectionState): {
  minEur: number;
  maxEur: number;
  leadTime: string;
  breakdown: string[];
} {
  const isThreePiece = selections.suit_pieces === 'three_piece';
  const construction = selections.construction as string;
  const mill = selections.fabric_mill_origin as string;

  let baseMin = isThreePiece ? 1848 : 1498;
  let baseMax = isThreePiece ? 2250 : 1850;
  const breakdown: string[] = [
    isThreePiece
      ? '3-delig maatpak (incl. gilet, startprijs €1.848)'
      : '2-delig maatpak (startprijs €1.498)',
  ];

  if (construction === 'made_in_italy') {
    baseMin = Math.max(baseMin, isThreePiece ? 2448 : 2098);
    baseMax = baseMin + 550;
    breakdown.push('Made in Italy handgemaakt Full Canvas (+topsegment)');
  } else if (construction === 'unconstructed') {
    baseMin = isThreePiece ? 1448 : 1098;
    baseMax = baseMin + 450;
    breakdown.push('Unconstructed soft tailoring');
  } else if (construction === 'half_canvas') {
    baseMin = isThreePiece ? 1648 : 1298;
    baseMax = baseMin + 450;
    breakdown.push('Half Canvas binnenwerk');
  } else {
    breakdown.push('Full Canvas doorlopend paardenhaar binnenwerk');
  }

  if (mill === 'italian_mills') {
    baseMax += 350;
    breakdown.push('Italiaanse weverij (VBC / Loro Piana / Zegna)');
  } else {
    baseMax += 250;
    breakdown.push('Britse weverij (Holland & Sherry / Harrisons / Fox)');
  }

  // Shirt + tie estimate note
  breakdown.push('Excl. maatoverhemd (±€165–€220 p/st), grenadine das (±€95–€140) & schoenen');

  const leadTime =
    construction === 'made_in_italy'
      ? '6 tot 7 weken (handgemaakt + cut-length)'
      : '3–4 weken (eigen collectie) of 5–6 weken (cut-length weverij)';

  return { minEur: baseMin, maxEur: baseMax, leadTime, breakdown };
}

export function buildImageGenerationPrompt(
  selections: SelectionState,
  personalization: AvatarPersonalization
): string {
  const getOptName = (decisionId: string) => {
    for (const cat of suitCatalog.categories) {
      const dec = cat.decisions.find((d) => d.id === decisionId);
      if (dec) {
        const opts = getSelectedOptions(dec, selections);
        return opts.map((o) => o.name).join(', ');
      }
    }
    return '';
  };

  const hairMap: Record<AvatarPersonalization['hairStyle'], string> = {
    compact_curls: 'short compact dark curly hair',
    short_textured: 'short modern textured hair',
    classic_sidepart: 'neat classic side-parted hair',
  };

  const sideburnMap: Record<AvatarPersonalization['sideburns'], string> = {
    taper_fade: 'clean short taper fade sideburns',
    mid_ear_classic: 'classic mid-ear sideburns',
    short_blunt: 'crisp short blunt sideburns',
  };

  const poseMap: Record<AvatarPersonalization['poseMode'], string> = {
    full_suit: 'full-length standing ceremony portrait wearing the complete tailored suit jacket',
    waistcoat_only:
      'relaxed Tuscan dinner reception look with the suit jacket removed, wearing the waistcoat over the crisp tailored dress shirt with sleeves neatly fitted and two-tone Tissot Le Locle dress watch clearly visible on the left wrist',
    evening_open_collar:
      'warm Italian evening party pose with jacket off, necktie removed, top shirt button casually unbuttoned, effortless sartorial charm',
    detail_zoom:
      'editorial close-up tailoring portrait focusing on the jacket lapel, tie dimple, linen pocket square, and fresh Tuscan boutonniere',
  };

  const lightDesc =
    personalization.lighting === 'golden_hour'
      ? 'warm late-afternoon Tuscan golden hour sunlight with soft amber rim light'
      : 'bright clear June Mediterranean midday sunlight with soft cypress shadows';

  const isThreePiece = selections.suit_pieces === 'three_piece';
  const sunglassesText = personalization.showSunglassesInPreview
    ? `Wearing ${getOptName('sunglasses')}. `
    : '';

  return [
    `High-fashion editorial full-body wedding portrait of an athletic groom with broad shoulders and tailored V-taper build, ${hairMap[personalization.hairStyle]}, ${sideburnMap[personalization.sideburns]}, confident relaxed smile.`,
    `Pose & Styling: ${poseMap[personalization.poseMode]}.`,
    `Suit: Bespoke made-to-measure ${isThreePiece ? '3-piece' : '2-piece'} suit by Nassau Tailors in ${getOptName('fabric_color')}, crafted from ${getOptName('fabric_material')} (${getOptName('fabric_pattern')}), ${getOptName('fit')}, ${getOptName('construction')}.`,
    `Jacket details: ${getOptName('jacket_closure')}, ${getOptName('lapel_style')} (${getOptName('lapel_width')}), ${getOptName('shoulder_style')}, ${getOptName('jacket_pockets')}, ${getOptName('breast_pocket')} breast pocket, ${getOptName('jacket_buttons')} buttons.`,
    isThreePiece
      ? `Waistcoat: ${getOptName('waistcoat_style')} in ${getOptName('waistcoat_fabric')} (${getOptName('waistcoat_lapels')}).`
      : 'No waistcoat (2-piece configuration).',
    `Trousers: ${getOptName('trouser_rise')}, ${getOptName('trouser_waistband')}, ${getOptName('trouser_pleats')}, ${getOptName('trouser_cuff')}, ${getOptName('trouser_break')}.`,
    `Shirt & Neckwear: ${getOptName('shirt_color')} ${getOptName('shirt_fabric')} dress shirt with ${getOptName('shirt_collar')} collar and ${getOptName('shirt_cuffs')}. ${getOptName('neckwear_type')} in ${getOptName('neckwear_color')} (${getOptName('neckwear_fabric')}). Pocket square: ${getOptName('pocket_square')}.`,
    `Footwear & Accessories: ${getOptName('shoe_model')} in ${getOptName('shoe_color')}, ${getOptName('socks_style')}. Watch: ${getOptName('watch_styling')} on left wrist. ${sunglassesText}Boutonniere on left lapel: ${getOptName('boutonniere_style')}.`,
    `Setting: Historic sandstone courtyard of Villa Castelletto in Sinalunga, Tuscany, Italy, framed by manicured Tuscan cypress trees, olive groves, and sunlit limestone arches. Lighting: ${lightDesc}. Shot on 85mm prime lens, crisp fabric weave detail, timeless Vogue / The Rake sartorial photography aesthetic.`,
  ].join('\n');
}

export function buildWhatsappSummary(
  selections: SelectionState,
  notes: Record<string, string>,
  checklist: ChecklistItem[]
): string {
  const visible = getVisibleCategories(selections);
  const budget = estimateBudgetAndLeadTime(selections);
  const lines: string[] = [
    `*TROUWPAK DOSSIER — VILLA CASTELLETTO 2027*`,
    `Kleermaker: ${suitCatalog.meta.tailor.name} (${suitCatalog.meta.tailor.location})`,
    `Trouwdatum: ${suitCatalog.meta.weddingContext.ceremonyDate}`,
    `Richtbudget maatpak: €${budget.minEur.toLocaleString('nl-NL')} – €${budget.maxEur.toLocaleString('nl-NL')}`,
    `Levertijd: ${budget.leadTime}`,
    ``,
  ];

  for (const cat of visible) {
    lines.push(`*${cat.step}. ${cat.title.toUpperCase()}*`);
    for (const dec of cat.decisions) {
      const opts = getSelectedOptions(dec, selections);
      const val = opts.length > 0 ? opts.map((o) => o.name).join(' + ') : 'Nog kiezen';
      lines.push(`• ${dec.label}: ${val}`);
    }
    if (notes[cat.id]?.trim()) {
      lines.push(`  _Notitie:_ ${notes[cat.id].trim()}`);
    }
    lines.push('');
  }

  const openChecklist = checklist.filter((c) => !c.checked);
  if (openChecklist.length > 0) {
    lines.push(`*SHOWROOM CHECKLIST (NOG OPEN)*`);
    for (const item of openChecklist) {
      lines.push(`☐ ${item.text}`);
    }
  }

  return lines.join('\n');
}
