import React, { useId } from 'react';
import type { AvatarState, Decision, DecisionOption } from '../../types/suit';

interface OptionVisualProps {
  decision: Decision;
  option: DecisionOption;
  avatarState: AvatarState;
}

const INK = '#1F3B2C';
const INK_SOFT = '#5C625E';
const GOLD = '#C5A567';
const IVORY = '#FAF7F1';
const ESPRESSO = '#3B271C';

export const OptionVisual: React.FC<OptionVisualProps> = ({ decision, option, avatarState }) => {
  const uid = useId().replace(/:/g, '');
  const suitColor = avatarState.suitColor || '#1F3B2C';
  const suitShade = avatarState.suitShade || '#15291E';
  const shirtColor = avatarState.shirtColor || '#FAF6EE';
  const tieColor = avatarState.tieColor || '#EAE0C8';
  const shoeColor = option.hex || avatarState.shoeColor || '#3B271C';

  const vt = decision.visualType;

  // 1. COLOR SWATCHES — realistic woven fabric swatch with weave texture overlay + hex
  if (vt === 'color_swatches') {
    const baseHex = option.hex && option.hex !== 'transparent' ? option.hex : suitColor;
    const isLight =
      baseHex.toUpperCase() === '#FFFFFF' ||
      baseHex.toUpperCase() === '#FAF6EE' ||
      baseHex.toUpperCase() === '#EAE0C8' ||
      baseHex.toUpperCase() === '#E8DFC8' ||
      baseHex.toUpperCase() === '#DDD3BE';
    const weaveStroke = isLight ? 'rgba(60,50,35,0.12)' : 'rgba(255,255,255,0.11)';
    const weaveAlt = isLight ? 'rgba(60,50,35,0.06)' : 'rgba(0,0,0,0.18)';
    const isSuede = decision.id === 'shoe_color';
    const isLining = decision.id === 'jacket_lining_color';

    return (
      <div className="relative h-20 w-full overflow-hidden rounded-xl border border-[#DDD4C5] shadow-inner">
        <svg viewBox="0 0 180 80" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`sw-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse">
              {isSuede ? (
                <>
                  <circle cx="2" cy="2" r="0.9" fill={weaveStroke} />
                  <circle cx="6" cy="5" r="1.1" fill={weaveAlt} />
                  <circle cx="4" cy="7" r="0.7" fill={weaveStroke} />
                </>
              ) : isLining ? (
                <>
                  <path d="M0 4 Q4 0 8 4 Q4 8 0 4 Z" fill="none" stroke={weaveStroke} strokeWidth="0.7" />
                </>
              ) : (
                <>
                  <path d="M0 2 H8 M0 6 H8" stroke={weaveStroke} strokeWidth="0.9" />
                  <path d="M2 0 V8 M6 0 V8" stroke={weaveAlt} strokeWidth="0.9" />
                </>
              )}
            </pattern>
            <linearGradient id={`sh-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={isLight ? '0.25' : '0.16'} />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <rect width="180" height="80" fill={baseHex} />
          <rect width="180" height="80" fill={`url(#sw-${uid})`} />
          <rect width="180" height="80" fill={`url(#sh-${uid})`} />
          {/* Pinked tailor swatch notch edge on right */}
          <path
            d="M174 0 L180 6 L174 12 L180 18 L174 24 L180 30 L174 36 L180 42 L174 48 L180 54 L174 60 L180 66 L174 72 L180 80 L180 0 Z"
            fill="#F7F4EE"
          />
        </svg>
        {option.hex && option.hex !== 'transparent' && (
          <span
            className={`absolute bottom-1.5 left-2 rounded-md px-1.5 py-0.5 text-[10px] font-mono tracking-wider backdrop-blur-sm ${
              isLight ? 'bg-black/10 text-[#1C1F1D]' : 'bg-black/35 text-[#F7F4EE]'
            }`}
          >
            {option.hex.toUpperCase()}
          </span>
        )}
      </div>
    );
  }

  // 2. BUTTON SWATCHES — natural horn / corozo 4-hole button
  if (vt === 'button_swatches') {
    const btnHex = option.hex || '#4A3222';
    return (
      <div className="flex h-20 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 120 70" className="h-16 w-28">
          <defs>
            <radialGradient id={`btn-${uid}`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="40%" stopColor={btnHex} />
              <stop offset="100%" stopColor="#140D08" />
            </radialGradient>
          </defs>
          {/* Small sleeve button */}
          <circle cx="34" cy="39" r="14" fill={btnHex} stroke="#00000033" strokeWidth="1" />
          <circle cx="34" cy="39" r="11" fill={`url(#btn-${uid})`} />
          <circle cx="31" cy="36" r="1.4" fill="#1A120D" />
          <circle cx="37" cy="36" r="1.4" fill="#1A120D" />
          <circle cx="31" cy="42" r="1.4" fill="#1A120D" />
          <circle cx="37" cy="42" r="1.4" fill="#1A120D" />
          {/* Main front jacket button */}
          <circle cx="74" cy="35" r="24" fill={btnHex} stroke="#00000030" strokeWidth="1.2" />
          <circle cx="74" cy="35" r="19" fill={`url(#btn-${uid})`} stroke="#ffffff22" strokeWidth="1" />
          {/* Horn marbling arcs */}
          <path d="M58 29 Q72 22 88 32" fill="none" stroke="#ffffff22" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M60 44 Q75 49 87 39" fill="none" stroke="#00000033" strokeWidth="2" strokeLinecap="round" />
          {/* 4 Holes + crossed thread */}
          <circle cx="69" cy="30" r="2.2" fill="#150E0A" />
          <circle cx="79" cy="30" r="2.2" fill="#150E0A" />
          <circle cx="69" cy="40" r="2.2" fill="#150E0A" />
          <circle cx="79" cy="40" r="2.2" fill="#150E0A" />
          <path d="M69 30 L79 40 M79 30 L69 40" stroke="#DDD2C0" strokeWidth="1.3" strokeOpacity="0.65" />
        </svg>
      </div>
    );
  }

  // 3. SILHOUETTE TOGGLE — 3-piece vs 2-piece
  if (vt === 'silhouette_toggle') {
    const threePiece = option.id === 'three_piece';
    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 120 96" className="h-22 w-28">
          {/* Shirt collar */}
          <path d="M47 14 L60 36 L73 14 Z" fill={shirtColor} stroke="#D4CCC0" strokeWidth="0.8" />
          {/* Tie */}
          <path d="M57 18 L63 18 L62 42 L60 47 L58 42 Z" fill={tieColor} stroke="#B9AC96" strokeWidth="0.6" />
          {/* Waistcoat for 3-piece */}
          {threePiece && (
            <path
              d="M46 34 L60 46 L74 34 L77 74 L60 80 L43 74 Z"
              fill={suitShade}
              stroke={GOLD}
              strokeWidth="0.9"
            />
          )}
          {/* Jacket left & right panels */}
          <path
            d="M46 14 L26 22 L19 72 L30 74 L35 42 L37 86 L58 84 L58 52 L44 26 Z"
            fill={suitColor}
            stroke={suitShade}
            strokeWidth="1"
          />
          <path
            d="M74 14 L94 22 L101 72 L90 74 L85 42 L83 86 L62 84 L62 52 L76 26 Z"
            fill={suitColor}
            stroke={suitShade}
            strokeWidth="1"
          />
          {/* Waistcoat button dots */}
          {threePiece && (
            <>
              <circle cx="60" cy="53" r="1.4" fill={GOLD} />
              <circle cx="60" cy="61" r="1.4" fill={GOLD} />
              <circle cx="60" cy="69" r="1.4" fill={GOLD} />
            </>
          )}
          <text x="60" y="94" textAnchor="middle" fontSize="8" fill={INK} fontWeight="600">
            {threePiece ? '3-DELIG · MET GILET' : '2-DELIG · LUCHTIG'}
          </text>
        </svg>
      </div>
    );
  }

  // 4. CUTAWAY DIAGRAM — Unconstructed vs Half Canvas vs Full Canvas vs Made in Italy
  if (vt === 'cutaway_diagram') {
    const isFull = option.id === 'full_canvas' || option.id === 'made_in_italy';
    const isHalf = option.id === 'half_canvas';
    const isUncon = option.id === 'unconstructed';
    const isItaly = option.id === 'made_in_italy';

    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0] px-2">
        <svg viewBox="0 0 180 88" className="h-22 w-full max-w-[190px]">
          {/* Outer jacket half silhouette */}
          <path
            d="M36 10 L76 16 L80 80 L28 80 L24 34 Z"
            fill={suitColor}
            stroke={suitShade}
            strokeWidth="1.2"
          />
          {/* Internal floating canvas layer */}
          {!isUncon && (
            <path
              d={
                isFull
                  ? 'M37 14 L73 19 L76 76 L32 76 L29 36 Z'
                  : 'M37 14 L73 19 L74 47 L31 47 L29 36 Z'
              }
              fill={GOLD}
              fillOpacity="0.45"
              stroke={GOLD}
              strokeWidth="1.2"
              strokeDasharray={isItaly ? '2 1.5' : '3 2'}
            />
          )}
          {/* Pad stitching chevrons */}
          {isFull && (
            <path
              d="M42 24 L46 28 M50 25 L54 29 M42 36 L46 40 M50 37 L54 41 M44 54 L48 58 M54 55 L58 59"
              stroke="#FAF6EE"
              strokeWidth="1"
              strokeOpacity="0.8"
            />
          )}
          {isHalf && (
            <path
              d="M42 24 L46 28 M50 25 L54 29 M42 36 L46 40"
              stroke="#FAF6EE"
              strokeWidth="1"
              strokeOpacity="0.8"
            />
          )}
          {/* Labels on right */}
          <g fontSize="7.5" fill={INK}>
            <line x1="76" y1="26" x2="94" y2="26" stroke={INK_SOFT} strokeWidth="0.7" />
            <text x="97" y="29" fontWeight="600">
              {isUncon ? 'Geen canvas' : isItaly ? 'Handgemaakt canvas' : 'Paardenhaar borst'}
            </text>
            <line x1="76" y1="58" x2="94" y2="58" stroke={INK_SOFT} strokeWidth="0.7" />
            <text x="97" y="61" fill={INK_SOFT}>
              {isFull ? 'Doorlopend tot zoom' : isHalf ? 'Lichter onderpand' : 'Enkele wol-laag'}
            </text>
            <text x="97" y="75" fontSize="6.8" fill={GOLD} fontWeight="700">
              {isItaly ? '★ TOP HANDWERK' : isFull ? '★ 3D REVERS-ROL' : isHalf ? 'BALANS' : 'ULTRA KOEL'}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // 5. FIT COMPARISON
  if (vt === 'fit_comparison') {
    const isTailored = option.id === 'tailored_athletic';
    const isSlim = option.id === 'slim_fit';
    const waistInset = isSlim ? 9 : isTailored ? 6 : 2;
    const legWidth = isSlim ? 10 : isTailored ? 13 : 16;

    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 150 90" className="h-22 w-36">
          {/* Torso + trouser silhouette */}
          <path
            d={`M48 12 L102 12 L${96 - waistInset} 44 L${99 - waistInset / 2} 52 L${95} 84 L${95 - legWidth} 84 L75 56 L${55 + legWidth} 84 L55 84 L${51 + waistInset / 2} 52 L${54 + waistInset} 44 Z`}
            fill={suitColor}
            fillOpacity="0.16"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Measurement guide arrows */}
          <line x1="44" y1="18" x2="106" y2="18" stroke={GOLD} strokeWidth="1" strokeDasharray="2 2" />
          <line x1="50" y1="44" x2="100" y2="44" stroke={GOLD} strokeWidth="1.2" />
          <circle cx="75" cy="44" r="2.2" fill={GOLD} />
          <text x="112" y="21" fontSize="7" fill={INK_SOFT}>Schouder</text>
          <text x="106" y="47" fontSize="7" fill={INK} fontWeight="600">
            {isTailored ? 'V-taper' : isSlim ? 'Strak' : 'Vloeiend'}
          </text>
        </svg>
      </div>
    );
  }

  // 6. TEXTURE CARDS (magnified weave loupe)
  if (vt === 'texture_cards') {
    const id = option.id;
    const isShirt = decision.id === 'shirt_fabric';
    const isTie = decision.id === 'neckwear_fabric';
    const fillBase = isShirt ? shirtColor : isTie ? tieColor : suitColor;
    const lineA = isShirt || isTie ? 'rgba(60,45,30,0.22)' : 'rgba(255,255,255,0.22)';
    const lineB = isShirt || isTie ? 'rgba(60,45,30,0.11)' : 'rgba(0,0,0,0.28)';

    return (
      <div className="flex h-20 w-full items-center gap-3 rounded-xl bg-[#F3EEE5] border border-[#E5DDD0] px-3">
        <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0">
          <defs>
            <clipPath id={`clip-${uid}`}>
              <circle cx="32" cy="32" r="27" />
            </clipPath>
            <pattern id={`tex-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse">
              {id === 'high_twist_wool' || id === 'grenadine_silk' ? (
                <>
                  <rect width="10" height="10" fill={fillBase} />
                  <path d="M0 3 H10 M0 8 H10" stroke={lineA} strokeWidth="1.4" />
                  <path d="M3 0 V10 M8 0 V10" stroke={lineB} strokeWidth="1.4" />
                  <circle cx="5.5" cy="5.5" r="1.2" fill="rgba(255,255,255,0.14)" />
                </>
              ) : id === 'wool_silk_linen' || id === 'shantung_silk' || id === 'cotton_linen' || id === 'pure_linen' ? (
                <>
                  <rect width="10" height="10" fill={fillBase} />
                  <path d="M0 2 H7 M3 6 H10 M1 9 H8" stroke={lineA} strokeWidth="1.3" strokeLinecap="round" />
                  <path d="M4 0 V10" stroke={lineB} strokeWidth="0.6" />
                </>
              ) : (
                <>
                  <rect width="10" height="10" fill={fillBase} />
                  <path d="M-2 10 L10 -2 M3 10 L12 1" stroke={lineA} strokeWidth="1.2" />
                </>
              )}
            </pattern>
          </defs>
          <g clipPath={`url(#clip-${uid})`}>
            <rect width="64" height="64" fill={`url(#tex-${uid})`} />
            {(id === 'wool_mohair' || id === 'satin_jacquard' || id === 'fine_twill') && (
              <ellipse cx="22" cy="20" rx="22" ry="10" fill="#ffffff" fillOpacity="0.22" transform="rotate(-25 22 20)" />
            )}
          </g>
          <circle cx="32" cy="32" r="27" fill="none" stroke={GOLD} strokeWidth="1.8" />
        </svg>
        <div className="min-w-0 flex-1 text-left">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1F3B2C]">
            Weefstructuur · 10× Loupe
          </div>
          <div className="mt-0.5 text-xs text-[#5C625E] leading-snug">
            {id === 'high_twist_wool' && 'Open getwijnde zomerwol · ademt & kreukvrij'}
            {id === 'wool_silk_linen' && 'Subtiele slub-textuur met zachte zijdeglans'}
            {id === 'wool_mohair' && 'Koele vezel met verfijnde feestelijke glans'}
            {id === 'pure_linen' && 'Losse zomervezel met karakteristieke kreuk'}
            {id === 'fine_twill' && 'Fijne diagonale keperbinding · opaak & soepel'}
            {id === 'poplin' && 'Gladde lichte platbinding · koel & strak'}
            {id === 'cotton_linen' && 'Luchtige mix met subtiele zomernerf'}
            {id === 'grenadine_silk' && '3D open Como-gaasweving · matte diepte'}
            {id === 'shantung_silk' && 'Ruwe zomerzijde met onregelmatige draadjes'}
            {id === 'satin_jacquard' && 'Gladde feestelijke zijde met heldere glans'}
          </div>
        </div>
      </div>
    );
  }

  // 7. SCALE SELECTOR — Fabric GSM Weight Gauge
  if (vt === 'scale_selector') {
    const pos = option.id === 'ultralight_210_235' ? 22 : option.id === 'summer_mid_240_270' ? 52 : 84;
    const gsmText = option.id === 'ultralight_210_235' ? '220 g/m²' : option.id === 'summer_mid_240_270' ? '255 g/m²' : '290 g/m²';
    return (
      <div className="flex h-20 w-full flex-col justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0] px-4">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#5C625E] mb-2">
          <span>Ultralicht</span>
          <span className="text-[#1F3B2C]">Sweet Spot Toscane</span>
          <span>4-Seizoenen</span>
        </div>
        <div className="relative h-2.5 w-full rounded-full bg-[#DFD6C7]">
          {/* Sweet spot zone */}
          <div className="absolute left-[38%] right-[32%] top-0 bottom-0 rounded-full bg-[#C5A567]/50" />
          {/* Active marker */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-5 w-5 rounded-full border-2 border-[#FDFBF7] bg-[#1F3B2C] shadow"
            style={{ left: `${pos}%` }}
          />
        </div>
        <div className="mt-2 text-center text-xs font-semibold text-[#1F3B2C]">{gsmText}</div>
      </div>
    );
  }

  // 8. PATTERN CARDS — live tinted with suitColor
  if (vt === 'pattern_cards') {
    const isHerr = option.id === 'subtle_herringbone';
    const isCheck = option.id === 'windowpane_check';
    return (
      <div className="h-20 w-full overflow-hidden rounded-xl border border-[#DDD4C5]">
        <svg viewBox="0 0 180 80" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`pat-${uid}`} width={isCheck ? 24 : 12} height={isCheck ? 24 : 12} patternUnits="userSpaceOnUse">
              <rect width="24" height="24" fill={suitColor} />
              {isHerr ? (
                <path
                  d="M0 6 L6 0 L12 6 M0 12 L6 6 L12 12"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.16"
                  strokeWidth="1.2"
                />
              ) : isCheck ? (
                <path
                  d="M0 12 H24 M12 0 V24"
                  fill="none"
                  stroke="#E8DFC8"
                  strokeOpacity="0.28"
                  strokeWidth="0.9"
                />
              ) : (
                <>
                  <path d="M0 3 H12 M0 9 H12" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="0.8" />
                  <path d="M3 0 V12 M9 0 V12" stroke="#000000" strokeOpacity="0.18" strokeWidth="0.8" />
                </>
              )}
            </pattern>
          </defs>
          <rect width="180" height="80" fill={`url(#pat-${uid})`} />
        </svg>
      </div>
    );
  }

  // 9. INFO CARDS — Italian vs British Mill Crest
  if (vt === 'info_cards') {
    const isItalian = option.id === 'italian_mills';
    return (
      <div className="flex h-20 w-full items-center justify-between rounded-xl bg-[#F3EEE5] border border-[#E5DDD0] px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A567] bg-[#1F3B2C] text-[#F7F4EE] font-serif text-base font-semibold">
            {isItalian ? 'IT' : 'UK'}
          </div>
          <div>
            <div className="text-xs font-semibold text-[#1C1F1D]">
              {isItalian ? 'Biella & Como · Italië' : 'Huddersfield & Schotland · UK'}
            </div>
            <div className="text-[11px] text-[#5C625E]">
              {isItalian ? 'Loro Piana · Zegna · VBC · Barbera' : 'Holland & Sherry · Fox · Harrisons'}
            </div>
          </div>
        </div>
        <span className="rounded-full bg-[#E9EFEA] px-2.5 py-1 text-[10px] font-semibold text-[#1F3B2C]">
          3–6 wk
        </span>
      </div>
    );
  }

  // 10. JACKET FRONT SVG — 2btn / 3-roll-2 / 1btn / DB 6x2
  if (vt === 'jacket_front_svg') {
    const isDB = option.id === 'double_breasted';
    const is3r2 = option.id === 'single_3roll2';
    const is1btn = option.id === 'single_1btn';

    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 120 94" className="h-22 w-28">
          {/* Shirt V */}
          <path d="M46 10 L60 44 L74 10 Z" fill={shirtColor} stroke="#D5CCC0" strokeWidth="0.8" />
          {/* Jacket Body */}
          <path
            d="M46 10 L26 18 L24 84 L57 86 L60 76 L63 86 L96 84 L94 18 L74 10 L60 46 Z"
            fill={suitColor}
            stroke={suitShade}
            strokeWidth="1.2"
          />
          {/* Lapel lines */}
          <path
            d={
              isDB
                ? 'M46 10 L35 28 L42 32 L59 54 M74 10 L85 28 L78 32 L61 54'
                : 'M46 10 L37 30 L43 32 L60 50 M74 10 L83 30 L77 32 L60 50'
            }
            fill="none"
            stroke="#FAF6EE"
            strokeOpacity="0.65"
            strokeWidth="1.3"
          />
          {/* Closure buttons */}
          {isDB ? (
            <>
              <circle cx="51" cy="48" r="2.2" fill={GOLD} />
              <circle cx="69" cy="48" r="2.2" fill={GOLD} />
              <circle cx="51" cy="59" r="2.2" fill={GOLD} />
              <circle cx="69" cy="59" r="2.2" fill={GOLD} />
              <circle cx="51" cy="70" r="2.2" fill={GOLD} />
              <circle cx="69" cy="70" r="2.2" fill={GOLD} />
            </>
          ) : is3r2 ? (
            <>
              <circle cx="57" cy="43" r="1.8" fill={GOLD} fillOpacity="0.6" />
              <circle cx="60" cy="54" r="2.4" fill={GOLD} />
              <circle cx="60" cy="66" r="2.4" fill={GOLD} />
            </>
          ) : is1btn ? (
            <circle cx="60" cy="56" r="2.6" fill={GOLD} />
          ) : (
            <>
              <circle cx="60" cy="53" r="2.4" fill={GOLD} />
              <circle cx="60" cy="65" r="2.4" fill={GOLD} />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 11. LAPEL DIAGRAM — Peak vs Notch
  if (vt === 'lapel_diagram') {
    const isPeak = option.id === 'peak_lapel';
    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 140 90" className="h-22 w-32">
          {/* Shirt & Tie hint */}
          <path d="M52 8 L70 58 L88 8 Z" fill={shirtColor} />
          <path d="M66 12 L74 12 L73 52 L70 58 L67 52 Z" fill={tieColor} />
          {/* Suit backdrop */}
          <path d="M18 14 L52 8 L70 64 L88 8 L122 14 L118 86 L22 86 Z" fill={suitColor} />
          {/* Highlighted Lapels */}
          {isPeak ? (
            <>
              <path
                d="M52 8 L45 24 L31 18 L48 48 L70 64 L54 22 Z"
                fill={suitShade}
                stroke={GOLD}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M88 8 L95 24 L109 18 L92 48 L70 64 L86 22 Z"
                fill={suitShade}
                stroke={GOLD}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Left lapel buttonhole */}
              <line x1="92" y1="26" x2="99" y2="24" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path
                d="M52 8 L44 24 L51 28 L39 36 L52 54 L70 64 L54 22 Z"
                fill={suitShade}
                stroke={GOLD}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M88 8 L96 24 L89 28 L101 36 L88 54 L70 64 L86 22 Z"
                fill={suitShade}
                stroke={GOLD}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <line x1="89" y1="33" x2="96" y2="33" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 12. WIDTH SLIDER — 7cm / 8.5cm / 9.5cm lapel width
  if (vt === 'width_slider') {
    const w = option.id === 'slim_7cm' ? 14 : option.id === 'classic_8_5cm' ? 22 : 29;
    const label = option.id === 'slim_7cm' ? '7,0 cm' : option.id === 'classic_8_5cm' ? '8,5 cm' : '9,5 cm';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 80" className="h-20 w-40">
          <path d="M52 8 L108 8 L118 76 L42 76 Z" fill={suitColor} />
          <path d="M68 8 L80 56 L92 8 Z" fill={shirtColor} />
          {/* Measured left lapel */}
          <path
            d={`M92 8 L${92 + w} 26 L${86 + w * 0.6} 50 L80 58 Z`}
            fill={suitShade}
            stroke={GOLD}
            strokeWidth="1.5"
          />
          {/* Measurement caliper */}
          <line x1="88" y1="30" x2={92 + w} y2="30" stroke="#FAF6EE" strokeWidth="1.2" />
          <line x1="88" y1="26" x2="88" y2="34" stroke="#FAF6EE" strokeWidth="1.2" />
          <line x1={92 + w} y1="26" x2={92 + w} y2="34" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="128" y="42" fontSize="11" fontWeight="700" fill={INK}>
            {label}
          </text>
        </svg>
      </div>
    );
  }

  // 13. SHOULDER DIAGRAM — Spalla Camicia vs Lightly Padded
  if (vt === 'shoulder_diagram') {
    const isSoft = option.id === 'soft_spalla_camicia';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 80" className="h-20 w-40">
          <path
            d={
              isSoft
                ? 'M45 18 Q68 20 82 28 Q94 36 98 72 L45 72 Z'
                : 'M45 18 L86 22 Q94 24 98 72 L45 72 Z'
            }
            fill={suitColor}
            stroke={suitShade}
            strokeWidth="1.3"
          />
          {/* Armhole seam + Italian shirring ripples for soft */}
          <path
            d={isSoft ? 'M76 26 Q73 46 77 70' : 'M80 22 Q78 46 80 70'}
            fill="none"
            stroke={GOLD}
            strokeWidth="1.4"
            strokeDasharray={isSoft ? '2 2' : 'none'}
          />
          {!isSoft && (
            <path d="M56 19 L84 22 L80 28 L56 24 Z" fill={GOLD} fillOpacity="0.45" />
          )}
          <text x="108" y="38" fontSize="8" fontWeight="600" fill={INK}>
            {isSoft ? 'Natuurlijke' : 'Strakke'}
          </text>
          <text x="108" y="49" fontSize="8" fill={INK_SOFT}>
            {isSoft ? 'ronding' : 'dunne vulling'}
          </text>
        </svg>
      </div>
    );
  }

  // 14. POCKET DIAGRAM — Flap / Jetted / Patch
  if (vt === 'pocket_diagram') {
    const isFlap = option.id === 'flap_pockets';
    const isPatch = option.id === 'patch_pockets';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 140 80" className="h-20 w-36">
          <rect x="18" y="8" width="104" height="64" rx="8" fill={suitColor} />
          {isFlap && (
            <>
              <rect x="34" y="28" width="72" height="19" rx="3" fill={suitShade} stroke={GOLD} strokeWidth="1.3" />
              <line x1="36" y1="30" x2="104" y2="30" stroke="#FAF6EE" strokeOpacity="0.5" strokeDasharray="2 2" />
            </>
          )}
          {!isFlap && !isPatch && (
            <>
              <line x1="34" y1="37" x2="106" y2="37" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="34" y1="41" x2="106" y2="41" stroke="#FAF6EE" strokeOpacity="0.5" strokeWidth="1" />
            </>
          )}
          {isPatch && (
            <path
              d="M40 20 H100 V50 Q100 62 88 62 H52 Q40 62 40 50 Z"
              fill={suitShade}
              stroke={GOLD}
              strokeWidth="1.4"
              strokeDasharray="3 1.5"
            />
          )}
        </svg>
      </div>
    );
  }

  // 15. VENT DIAGRAM — Double vs Single
  if (vt === 'vent_diagram') {
    const isDouble = option.id === 'double_vent';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 140 82" className="h-20 w-36">
          {/* Rear jacket hem */}
          <path d="M32 10 L108 10 L114 72 L26 72 Z" fill={suitColor} stroke={suitShade} strokeWidth="1.2" />
          {/* Center back seam */}
          <line x1="70" y1="10" x2="70" y2={isDouble ? 72 : 42} stroke="#FAF6EE" strokeOpacity="0.35" strokeWidth="1" />
          {isDouble ? (
            <>
              <line x1="42" y1="42" x2="40" y2="72" stroke={GOLD} strokeWidth="2.2" />
              <line x1="98" y1="42" x2="100" y2="72" stroke={GOLD} strokeWidth="2.2" />
            </>
          ) : (
            <line x1="70" y1="42" x2="70" y2="72" stroke={GOLD} strokeWidth="2.4" />
          )}
        </svg>
      </div>
    );
  }

  // 16. LINING DIAGRAM — Half vs Full vs Unlined
  if (vt === 'lining_diagram') {
    const isHalf = option.id === 'half_lined';
    const isFull = option.id === 'full_lined';
    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 88" className="h-22 w-40">
          {/* Open jacket inside back */}
          <path d="M36 10 L104 10 L110 80 L30 80 Z" fill={suitColor} stroke={suitShade} strokeWidth="1.2" />
          {/* Lining coverage */}
          {isFull && (
            <path d="M38 12 L102 12 L107 78 L33 78 Z" fill={avatarState.liningColor} stroke={GOLD} strokeWidth="1" />
          )}
          {isHalf && (
            <>
              <path d="M38 12 L102 12 L104 42 Q70 36 36 42 Z" fill={avatarState.liningColor} stroke={GOLD} strokeWidth="1.2" />
              {/* Exposed piped seams below */}
              <line x1="56" y1="42" x2="54" y2="78" stroke={GOLD} strokeWidth="1" strokeDasharray="2 2" />
              <line x1="84" y1="42" x2="86" y2="78" stroke={GOLD} strokeWidth="1" strokeDasharray="2 2" />
              {/* Airflow waves */}
              <path d="M62 56 Q70 52 78 56 M62 65 Q70 61 78 65" fill="none" stroke="#FAF6EE" strokeWidth="1.2" strokeOpacity="0.8" />
            </>
          )}
          {!isFull && !isHalf && (
            <>
              <path d="M38 12 L102 12 L102 20 L38 20 Z" fill={avatarState.liningColor} />
              <path d="M58 40 Q70 35 82 40 M58 52 Q70 47 82 52 M58 64 Q70 59 82 64" fill="none" stroke="#FAF6EE" strokeWidth="1.3" strokeOpacity="0.8" />
            </>
          )}
          <text x="118" y="44" fontSize="7.5" fontWeight="600" fill={INK}>
            {isHalf ? 'Ademt' : isFull ? 'Volledig' : 'Max koel'}
          </text>
          <text x="118" y="54" fontSize="7" fill={INK_SOFT}>
            {isHalf ? 'onderrug' : isFull ? 'gevoerd' : 'open rug'}
          </text>
        </svg>
      </div>
    );
  }

  // 17. MULTI CHECKBOX — sartorial finishing details
  if (vt === 'multi_checkbox') {
    const id = option.id;
    return (
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 64 64" className="h-14 w-14">
          {id === 'functional_cuffs' && (
            <>
              <rect x="8" y="14" width="48" height="36" rx="4" fill={suitColor} />
              {[20, 29, 38, 47].map((x, idx) => (
                <circle key={x} cx={x} cy="34" r="4.2" fill={idx === 3 ? GOLD : ESPRESSO} stroke="#FAF6EE" strokeWidth="0.8" />
              ))}
            </>
          )}
          {id === 'amf_stitching' && (
            <>
              <path d="M10 10 L54 10 L36 54 L10 54 Z" fill={suitColor} />
              <path d="M48 12 L33 50" stroke={GOLD} strokeWidth="1.6" strokeDasharray="2.5 2.5" />
            </>
          )}
          {id === 'milanese_buttonhole' && (
            <>
              <path d="M10 12 L54 12 L54 52 L10 52 Z" fill={suitColor} rx="4" />
              <path d="M18 30 L42 30" stroke={GOLD} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="43" cy="30" r="3" fill="#FAF6EE" />
              <path d="M22 40 Q32 46 42 40" fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="2 1" />
            </>
          )}
          {id === 'monogram_date' && (
            <>
              <rect x="8" y="12" width="48" height="40" rx="6" fill={avatarState.liningColor} stroke={GOLD} strokeWidth="1.2" />
              <text x="32" y="31" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="12" fill="#FAF6EE">
                R &amp; F
              </text>
              <text x="32" y="43" textAnchor="middle" fontSize="7" fill={GOLD}>
                17.06.2027
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  // 18. WAISTCOAT SVG — Single vs Double Breasted
  if (vt === 'waistcoat_svg') {
    const isDB = option.id === 'double_breasted_waistcoat';
    const wcColor = avatarState.waistcoatColor === 'match_suit' ? suitColor : avatarState.waistcoatColor;
    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 120 92" className="h-22 w-28">
          <path d="M40 12 L60 40 L80 12 Z" fill={shirtColor} />
          <path d="M57 14 L63 14 L62 38 L60 42 L58 38 Z" fill={tieColor} />
          <path
            d={
              isDB
                ? 'M36 12 L46 12 L60 38 L74 12 L84 12 L88 76 L60 84 L32 76 Z'
                : 'M36 12 L46 12 L60 40 L74 12 L84 12 L88 74 L68 82 L60 74 L52 82 L32 74 Z'
            }
            fill={wcColor}
            stroke={GOLD}
            strokeWidth="1.2"
          />
          {isDB ? (
            <>
              {[46, 56, 66].map((y) => (
                <React.Fragment key={y}>
                  <circle cx="51" cy={y} r="2" fill={GOLD} />
                  <circle cx="69" cy={y} r="2" fill={GOLD} />
                </React.Fragment>
              ))}
            </>
          ) : (
            [45, 53, 61, 69].map((y) => <circle key={y} cx="60" cy={y} r="2" fill={GOLD} />)
          )}
        </svg>
      </div>
    );
  }

  // 19. WAISTBAND SVG — Side Adjusters vs Belt Loops
  if (vt === 'waistband_svg') {
    const isSide = option.id === 'side_adjusters';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 80" className="h-20 w-40">
          {/* Trouser top */}
          <path d="M24 18 H136 L140 72 H20 Z" fill={suitColor} />
          <rect x="24" y="18" width="112" height="16" fill={suitShade} stroke="#FAF6EE33" strokeWidth="0.8" />
          {isSide ? (
            <>
              {/* Extended tab in middle */}
              <rect x="66" y="21" width="26" height="10" rx="2" fill={suitColor} stroke={GOLD} strokeWidth="1" />
              {/* Gold side adjuster buckles on left & right */}
              <rect x="28" y="22" width="18" height="8" rx="1.5" fill={suitColor} stroke={GOLD} strokeWidth="1.3" />
              <rect x="43" y="21" width="5" height="10" rx="1" fill="none" stroke={GOLD} strokeWidth="1.6" />
              <rect x="114" y="22" width="18" height="8" rx="1.5" fill={suitColor} stroke={GOLD} strokeWidth="1.3" />
              <rect x="112" y="21" width="5" height="10" rx="1" fill="none" stroke={GOLD} strokeWidth="1.6" />
            </>
          ) : (
            <>
              {/* Brown suede belt + loops */}
              <rect x="24" y="21" width="112" height="10" fill={ESPRESSO} />
              <rect x="74" y="20" width="12" height="12" rx="1.5" fill="none" stroke={GOLD} strokeWidth="1.8" />
              {[36, 60, 100, 124].map((x) => (
                <rect key={x} x={x} y="18" width="4" height="16" fill={suitColor} stroke="#FAF6EE44" strokeWidth="0.6" />
              ))}
            </>
          )}
        </svg>
      </div>
    );
  }

  // 20. RISE DIAGRAM — High vs Mid Rise
  if (vt === 'rise_diagram') {
    const isHigh = option.id === 'high_rise';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 150 80" className="h-20 w-36">
          {/* Shirt torso */}
          <rect x="42" y="8" width="50" height="32" fill={shirtColor} stroke="#D5CCC0" />
          {/* Waistline guide (navel) */}
          <line x1="26" y1="26" x2="108" y2="26" stroke={GOLD} strokeDasharray="3 2" strokeWidth="1" />
          {/* Trousers starting high or mid */}
          <path
            d={isHigh ? 'M40 24 H94 L98 74 H70 L67 48 L64 74 H36 Z' : 'M40 36 H94 L98 74 H70 L67 54 L64 74 H36 Z'}
            fill={suitColor}
          />
          <text x="104" y={isHigh ? 28 : 40} fontSize="7.5" fontWeight="700" fill={INK}>
            {isHigh ? 'Natuurlijke taille' : 'Heuphoogte'}
          </text>
        </svg>
      </div>
    );
  }

  // 21. PLEAT DIAGRAM — Single Pleat vs Flat Front
  if (vt === 'pleat_diagram') {
    const isSingle = option.id === 'single_pleat';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 140 80" className="h-20 w-36">
          <path d="M30 12 H110 L114 72 H74 L70 46 L66 72 H26 Z" fill={suitColor} />
          <rect x="30" y="12" width="80" height="10" fill={suitShade} />
          {isSingle ? (
            <>
              {/* Crisp Italian single pleats */}
              <path d="M48 22 L45 48 L47 72" stroke={GOLD} strokeWidth="1.6" fill="none" />
              <path d="M51 22 L50 38" stroke="#FAF6EE" strokeOpacity="0.6" strokeWidth="1" />
              <path d="M92 22 L95 48 L93 72" stroke={GOLD} strokeWidth="1.6" fill="none" />
              <path d="M89 22 L90 38" stroke="#FAF6EE" strokeOpacity="0.6" strokeWidth="1" />
            </>
          ) : (
            <>
              <line x1="48" y1="30" x2="46" y2="72" stroke="#FAF6EE" strokeOpacity="0.3" strokeWidth="1" />
              <line x1="92" y1="30" x2="94" y2="72" stroke="#FAF6EE" strokeOpacity="0.3" strokeWidth="1" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 22. CUFF DIAGRAM — 4.5cm Turn-up vs Plain Hem
  if (vt === 'cuff_diagram') {
    const hasCuff = option.id === 'turn_up_4_5cm';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 150 82" className="h-20 w-36">
          <path d="M46 8 H96 L94 68 H48 Z" fill={suitColor} />
          <line x1="71" y1="8" x2="71" y2="68" stroke="#FAF6EE" strokeOpacity="0.35" strokeWidth="1" />
          {hasCuff && (
            <>
              <rect x="46" y="48" width="50" height="20" fill={suitShade} stroke={GOLD} strokeWidth="1.3" />
              <line x1="104" y1="48" x2="104" y2="68" stroke={INK} strokeWidth="1" />
              <text x="109" y="61" fontSize="8.5" fontWeight="700" fill={INK}>4,5 cm</text>
            </>
          )}
          {!hasCuff && (
            <>
              <line x1="48" y1="65" x2="94" y2="65" stroke={GOLD} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="104" y="62" fontSize="8" fill={INK_SOFT}>Strakke zoom</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  // 23. BREAK DIAGRAM — No Break vs Slight Break on Loafer
  if (vt === 'break_diagram') {
    const noBreak = option.id === 'no_break';
    return (
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 88" className="h-22 w-40">
          {/* Ankle / Sock */}
          <rect x="52" y="54" width="24" height="16" fill={avatarState.socks === 'no_show' ? avatarState.skinTone : '#233329'} />
          {/* Shoe side profile */}
          <path d="M46 66 Q58 66 72 64 Q86 64 114 70 Q120 73 116 78 H44 Z" fill={avatarState.shoeColor} />
          <rect x="44" y="77" width="73" height="3.5" fill="#1F130D" />
          {/* Trouser leg */}
          {noBreak ? (
            <path d="M48 8 H82 L80 60 H50 Z" fill={suitColor} stroke={GOLD} strokeWidth="1.1" />
          ) : (
            <path d="M48 8 H82 L80 54 Q87 61 79 67 H50 Z" fill={suitColor} stroke={GOLD} strokeWidth="1.1" />
          )}
          <text x="95" y="34" fontSize="8" fontWeight="700" fill={INK}>
            {noBreak ? 'No Break' : 'Slight Break'}
          </text>
          <text x="95" y="45" fontSize="7" fill={INK_SOFT}>
            {noBreak ? 'Kaarsrecht' : '1 zachte knik'}
          </text>
        </svg>
      </div>
    );
  }

  // 24. COLLAR SVG — Semi-spread vs Cutaway
  if (vt === 'collar_svg') {
    const isCutaway = option.id === 'cutaway';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 140 80" className="h-20 w-36">
          <rect x="20" y="10" width="100" height="62" rx="8" fill={shirtColor} stroke="#DDD4C5" />
          {/* Neck opening */}
          <path d="M48 16 Q70 26 92 16" fill="#E9DFD1" stroke="#C9BFA9" />
          {/* Tie knot */}
          <path d="M62 24 L78 24 L74 38 L78 72 H62 L66 38 Z" fill={tieColor} stroke="#C1B398" strokeWidth="0.8" />
          {/* Collar wings */}
          {isCutaway ? (
            <>
              <path d="M48 16 L66 28 L26 38 L30 22 Z" fill={IVORY} stroke={INK} strokeWidth="1.3" />
              <path d="M92 16 L74 28 L114 38 L110 22 Z" fill={IVORY} stroke={INK} strokeWidth="1.3" />
            </>
          ) : (
            <>
              <path d="M48 16 L66 28 L42 52 L34 26 Z" fill={IVORY} stroke={INK} strokeWidth="1.3" />
              <path d="M92 16 L74 28 L98 52 L106 26 Z" fill={IVORY} stroke={INK} strokeWidth="1.3" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 25. CUFF SVG — Single Barrel + Watch vs Double French Cuff
  if (vt === 'cuff_svg') {
    const isSingle = option.id === 'single_barrel_watch_allowance';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 80" className="h-20 w-40">
          {/* Jacket sleeve */}
          <rect x="14" y="20" width="54" height="40" rx="4" fill={suitColor} />
          {/* Shirt cuff */}
          <path
            d={isSingle ? 'M68 23 H102 L106 29 V51 L102 57 H68 Z' : 'M68 22 H110 V58 H68 Z'}
            fill={shirtColor}
            stroke="#C9BFA9"
            strokeWidth="1.2"
          />
          {!isSingle && <line x1="88" y1="22" x2="88" y2="58" stroke="#C9BFA9" strokeWidth="1" />}
          {/* Watch peeking on wrist for single, or cufflink for double */}
          {isSingle ? (
            <>
              <circle cx="96" cy="40" r="3" fill="#EAE3D5" stroke="#B6AB97" />
              <rect x="108" y="28" width="14" height="24" rx="3" fill="#C4C9CC" stroke={GOLD} strokeWidth="1.5" />
              <circle cx="115" cy="40" r="8.5" fill="#FAF7F1" stroke={GOLD} strokeWidth="1.8" />
              <line x1="115" y1="40" x2="115" y2="35" stroke={INK} strokeWidth="1" />
              <line x1="115" y1="40" x2="119" y2="40" stroke={INK} strokeWidth="1" />
            </>
          ) : (
            <>
              <rect x="93" y="35" width="10" height="10" rx="2" fill={GOLD} stroke={INK} strokeWidth="1" />
              <circle cx="98" cy="40" r="2.2" fill="#FAF6EE" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 26. NECKWEAR SVG — Tie vs Bow Tie
  if (vt === 'neckwear_svg') {
    const isTie = option.id === 'necktie';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 120 82" className="h-20 w-28">
          {isTie ? (
            <>
              <path d="M53 10 H67 L64 22 H56 Z" fill={tieColor} stroke="#9E9077" strokeWidth="1.1" />
              <path d="M56 22 H64 L70 64 L60 76 L50 64 Z" fill={tieColor} stroke="#9E9077" strokeWidth="1.1" />
              <line x1="60" y1="22" x2="60" y2="32" stroke="#8C7E66" strokeWidth="1" />
            </>
          ) : (
            <>
              <path d="M26 26 Q42 20 55 37 Q42 54 26 48 Q22 37 26 26 Z" fill={tieColor} stroke="#9E9077" strokeWidth="1.2" />
              <path d="M94 26 Q78 20 65 37 Q78 54 94 48 Q98 37 94 26 Z" fill={tieColor} stroke="#9E9077" strokeWidth="1.2" />
              <rect x="54" y="31" width="12" height="12" rx="2" fill={tieColor} stroke="#9E9077" strokeWidth="1.2" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 27. POCKET SQUARE SVG
  if (vt === 'pocket_square_svg') {
    const isPres = option.id === 'ivory_linen_presidential';
    const isPuff = option.id === 'silk_botanical_puff';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 140 80" className="h-20 w-36">
          <rect x="18" y="8" width="104" height="64" rx="8" fill={suitColor} />
          {isPres && <rect x="44" y="28" width="52" height="14" rx="1" fill="#FAF6EE" stroke="#DDD4C5" />}
          {isPuff && (
            <path
              d="M46 42 Q50 18 64 26 Q74 14 84 26 Q94 20 96 42 Z"
              fill="#DCE2D5"
              stroke={GOLD}
              strokeWidth="1"
            />
          )}
          {/* Barchetta curved pocket welt */}
          <path d="M36 42 Q70 37 104 42 L102 48 Q70 43 38 48 Z" fill={suitShade} stroke={GOLD} strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // 28. SHOE SVG — Loafer / Oxford / Double Monk
  if (vt === 'shoe_svg') {
    const isLoafer = option.id === 'suede_penny_or_tassel_loafer';
    const isMonk = option.id === 'double_monk';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 80" className="h-20 w-40">
          {/* Shoe silhouette */}
          <path
            d={
              isLoafer
                ? 'M26 36 Q42 46 66 36 Q84 32 104 44 Q124 50 134 56 Q138 62 128 65 H26 Q20 62 22 48 Z'
                : 'M26 28 Q44 36 68 28 Q84 30 106 44 Q126 50 136 56 Q138 62 128 65 H26 Q20 62 22 44 Z'
            }
            fill={shoeColor}
            stroke="#1C110B"
            strokeWidth="1.2"
          />
          {/* Sole + Heel */}
          <path d="M22 65 H134 V69 H54 V66 H48 V70 H22 Z" fill="#1C110B" />
          {/* Model-specific details */}
          {isLoafer && (
            <>
              {/* Penny saddle strap */}
              <path d="M68 35 L86 43 L80 54 L62 46 Z" fill="#00000028" stroke={GOLD} strokeOpacity="0.6" strokeWidth="1" />
              <ellipse cx="74" cy="44" rx="4" ry="2" fill={shoeColor} />
            </>
          )}
          {!isLoafer && !isMonk && (
            <>
              {/* Cap toe & laces */}
              <path d="M110 47 Q114 57 112 65" fill="none" stroke="#FAF6EE" strokeOpacity="0.35" strokeWidth="1.2" />
              <path d="M72 32 L80 35 M76 36 L84 39 M80 40 L88 43" stroke="#FAF6EE" strokeOpacity="0.6" strokeWidth="1.3" />
            </>
          )}
          {isMonk && (
            <>
              <rect x="66" y="34" width="8" height="6" rx="1" fill="none" stroke={GOLD} strokeWidth="1.6" />
              <rect x="79" y="40" width="8" height="6" rx="1" fill="none" stroke={GOLD} strokeWidth="1.6" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 29. FLOWER SVG — Boutonniere styles
  if (vt === 'flower_svg') {
    const isOlive = option.id === 'tuscan_olive_white_bloom';
    const isWarm = option.id === 'warm_terracotta_botanical';
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 120 82" className="h-20 w-28">
          {/* Lapel snippet */}
          <path d="M24 8 L96 8 L88 76 L32 76 Z" fill={suitColor} />
          {/* Stem */}
          <path d="M60 40 L56 68" stroke="#6F8668" strokeWidth="2.4" strokeLinecap="round" />
          {/* Olive sprig leaves */}
          {(isOlive || isWarm) && (
            <>
              <ellipse cx="48" cy="36" rx="10" ry="4" fill="#8FA68B" transform="rotate(-35 48 36)" />
              <ellipse cx="73" cy="32" rx="10" ry="4" fill="#7D9678" transform="rotate(28 73 32)" />
              <ellipse cx="69" cy="48" rx="8" ry="3.2" fill="#9BB197" transform="rotate(15 69 48)" />
            </>
          )}
          {/* Main bloom */}
          <circle cx="60" cy="34" r="12" fill={isWarm ? '#F3DFC8' : '#FAF8F4'} stroke="#E2D9C8" strokeWidth="1" />
          <circle cx="60" cy="34" r="7.5" fill={isWarm ? '#D9926A' : '#EFECE4'} />
          <circle cx="60" cy="34" r="3.5" fill={isWarm ? '#FAF6EE' : '#FFFFFF'} />
        </svg>
      </div>
    );
  }

  // 30. ACCESSORY CARD — Tissot Watch / Sunglasses
  if (vt === 'accessory_card') {
    const id = option.id;
    return (
      <div className="flex h-22 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
        <svg viewBox="0 0 160 80" className="h-20 w-40">
          {id === 'tissot_two_tone' && (
            <>
              {/* Two-tone steel & gold bracelet */}
              <rect x="20" y="30" width="120" height="20" rx="3" fill="#C4C9CC" />
              <rect x="20" y="35" width="120" height="4" fill={GOLD} />
              <rect x="20" y="42" width="120" height="4" fill={GOLD} />
              {/* Watch case */}
              <circle cx="80" cy="40" r="22" fill="#D2D6D9" stroke={GOLD} strokeWidth="3" />
              <circle cx="80" cy="40" r="17" fill="#FAF7F1" />
              {/* Guilloché dial & hands */}
              <circle cx="80" cy="40" r="11" fill="none" stroke="#E5DDD0" strokeWidth="0.8" />
              <line x1="80" y1="40" x2="80" y2="28" stroke="#1C1F1D" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="80" y1="40" x2="89" y2="43" stroke="#1C1F1D" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="80" cy="40" r="1.8" fill={GOLD} />
            </>
          )}
          {id === 'no_watch_traditional' && (
            <>
              <rect x="34" y="24" width="92" height="32" rx="6" fill={shirtColor} stroke="#D5CCC0" />
              <text x="80" y="44" textAnchor="middle" fontSize="9.5" fontFamily="Georgia, serif" fill={INK_SOFT}>
                Tijdloos · Zonder horloge
              </text>
            </>
          )}
          {(id === 'classic_tortoise' || id === 'gold_metal_frame') && (
            <>
              {/* Sunglasses */}
              <path d="M24 34 H136" stroke={id === 'classic_tortoise' ? '#5E3A22' : GOLD} strokeWidth={id === 'classic_tortoise' ? 3.5 : 1.8} />
              <rect
                x="32"
                y="26"
                width="38"
                height="28"
                rx={id === 'classic_tortoise' ? 8 : 13}
                fill="#283C30"
                fillOpacity="0.88"
                stroke={id === 'classic_tortoise' ? '#5E3A22' : GOLD}
                strokeWidth={id === 'classic_tortoise' ? 4 : 2}
              />
              <rect
                x="90"
                y="26"
                width="38"
                height="28"
                rx={id === 'classic_tortoise' ? 8 : 13}
                fill="#283C30"
                fillOpacity="0.88"
                stroke={id === 'classic_tortoise' ? '#5E3A22' : GOLD}
                strokeWidth={id === 'classic_tortoise' ? 4 : 2}
              />
              <path d="M70 36 Q80 30 90 36" fill="none" stroke={GOLD} strokeWidth="2" />
              <line x1="40" y1="32" x2="50" y2="44" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
              <line x1="98" y1="32" x2="108" y2="44" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </svg>
      </div>
    );
  }

  // 31. DETAIL CARD — bespoke mini-diagrams for every detail_card decision
  const id = option.id;
  return (
    <div className="flex h-20 w-full items-center justify-center rounded-xl bg-[#F3EEE5] border border-[#E5DDD0]">
      <svg viewBox="0 0 150 76" className="h-18 w-36">
        {(id === 'barchetta' || id === 'welt_straight') && (
          <>
            <rect x="20" y="10" width="110" height="56" rx="8" fill={suitColor} />
            {id === 'barchetta' ? (
              <path d="M38 40 Q75 31 112 40 L110 47 Q75 38 40 47 Z" fill={suitShade} stroke={GOLD} strokeWidth="1.4" />
            ) : (
              <rect x="38" y="36" width="74" height="8" fill={suitShade} stroke={GOLD} strokeWidth="1.4" />
            )}
          </>
        )}

        {(id === 'no_lapel' || id === 'with_lapel') && (
          <>
            <path d="M44 10 L75 46 L106 10 Z" fill={shirtColor} />
            <path d="M36 10 L46 10 L75 46 L104 10 L114 10 L114 68 H36 Z" fill={suitColor} />
            {id === 'with_lapel' && (
              <>
                <path d="M46 10 L58 30 L75 46 L65 46 L42 18 Z" fill={suitShade} stroke={GOLD} strokeWidth="1.2" />
                <path d="M104 10 L92 30 L75 46 L85 46 L108 18 Z" fill={suitShade} stroke={GOLD} strokeWidth="1.2" />
              </>
            )}
          </>
        )}

        {(id === 'breathable_lining' || id === 'full_suit_cloth_back') && (
          <>
            <path d="M42 10 H108 L112 68 H38 Z" fill={id === 'breathable_lining' ? avatarState.liningColor : suitColor} stroke={GOLD} strokeWidth="1.1" />
            {/* Cinch buckle on waist */}
            <rect x="50" y="42" width="50" height="7" rx="2" fill={suitShade} stroke={GOLD} strokeWidth="1.2" />
            <rect x="72" y="40" width="6" height="11" rx="1" fill="none" stroke={GOLD} strokeWidth="1.5" />
          </>
        )}

        {(id === 'extended_waistband' || id === 'standard_closure') && (
          <>
            <rect x="22" y="18" width="106" height="44" rx="4" fill={suitColor} />
            <rect x="22" y="18" width="106" height="16" fill={suitShade} />
            {id === 'extended_waistband' ? (
              <path d="M62 21 H102 Q106 26 102 31 H62 Z" fill={suitColor} stroke={GOLD} strokeWidth="1.3" />
            ) : (
              <>
                <line x1="75" y1="18" x2="75" y2="34" stroke={GOLD} strokeWidth="1.2" />
                <circle cx="81" cy="26" r="2.6" fill={GOLD} />
              </>
            )}
          </>
        )}

        {(id === 'french_placket' || id === 'concealed_placket') && (
          <>
            <rect x="28" y="8" width="94" height="60" rx="6" fill={shirtColor} stroke="#DDD4C5" />
            <line x1="75" y1="8" x2="75" y2="68" stroke="#D1C7B7" strokeWidth="1" />
            {id === 'french_placket' ? (
              [20, 36, 52].map((y) => <circle key={y} cx="75" cy={y} r="3" fill="#FAF7F1" stroke={GOLD} strokeWidth="1.2" />)
            ) : (
              <rect x="68" y="8" width="14" height="60" fill="#F2ECE0" stroke="#DDD4C5" />
            )}
          </>
        )}

        {(id === 'no_show_or_over_calf' || id === 'invisible_no_show') && (
          <>
            <rect x="56" y="12" width="24" height="42" fill={id === 'no_show_or_over_calf' ? '#1F3B2C' : avatarState.skinTone} />
            <path d="M52 50 H86 Q104 52 114 60 Q116 65 106 67 H50 Z" fill={avatarState.shoeColor} />
            {id === 'no_show_or_over_calf' && (
              <path d="M62 16 V48 M68 16 V48 M74 16 V48" stroke="#FAF6EE" strokeOpacity="0.22" strokeWidth="1" />
            )}
          </>
        )}

        {(id === 'no_belt_side_adjusters' || id === 'matching_suede_belt') && (
          <>
            <rect x="22" y="16" width="106" height="46" rx="4" fill={suitColor} />
            {id === 'matching_suede_belt' ? (
              <>
                <rect x="22" y="24" width="106" height="12" fill={ESPRESSO} />
                <rect x="68" y="23" width="14" height="14" rx="2" fill="none" stroke={GOLD} strokeWidth="2" />
              </>
            ) : (
              <>
                <rect x="22" y="20" width="106" height="14" fill={suitShade} />
                <rect x="30" y="23" width="16" height="8" rx="1" stroke={GOLD} fill={suitColor} strokeWidth="1.2" />
                <rect x="104" y="23" width="16" height="8" rx="1" stroke={GOLD} fill={suitColor} strokeWidth="1.2" />
              </>
            )}
          </>
        )}

        {(id === 'real_buttonhole_with_loop' || id === 'hidden_magnet') && (
          <>
            <path d="M36 10 H114 L106 66 H44 Z" fill={suitColor} />
            <circle cx="75" cy="28" r="9" fill="#FAF8F4" stroke="#E2D9C8" />
            <line x1="75" y1="36" x2="73" y2="58" stroke="#7A9474" strokeWidth="2.2" />
            {id === 'real_buttonhole_with_loop' ? (
              <>
                <line x1="65" y1="40" x2="85" y2="40" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M67 51 Q75 56 83 51" fill="none" stroke={GOLD} strokeWidth="1.5" strokeDasharray="2 1" />
              </>
            ) : (
              <circle cx="75" cy="44" r="6" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="2 2" />
            )}
          </>
        )}
      </svg>
    </div>
  );
};
