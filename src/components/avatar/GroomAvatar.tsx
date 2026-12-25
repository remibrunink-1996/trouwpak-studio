import React, { useId } from 'react';
import { motion } from 'framer-motion';
import type { AvatarState, LightingMode, ZoomTarget } from '../../types/suit';

interface GroomAvatarProps {
  avatar: AvatarState;
  lighting?: LightingMode;
  zoomTarget?: ZoomTarget;
  portraitPhoto?: string | null;
  usePortraitHead?: boolean;
  compact?: boolean;
  className?: string;
}

export const GroomAvatar: React.FC<GroomAvatarProps> = ({
  avatar,
  lighting = 'tuscan_sun',
  zoomTarget = 'chest',
  portraitPhoto = null,
  usePortraitHead = false,
  compact = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  const isGolden = lighting === 'golden_hour';
  const isJacketOff =
    avatar.poseMode === 'waistcoat_only' || avatar.poseMode === 'evening_open_collar';
  const isEvening = avatar.poseMode === 'evening_open_collar';
  const isDetailZoom = avatar.poseMode === 'detail_zoom';

  const suitColor = avatar.suitColor || '#1F3B2C';
  const suitShade = avatar.suitShade || '#15291E';
  const wcColor =
    avatar.waistcoatColor === 'match_suit' ? suitColor : avatar.waistcoatColor || suitColor;
  const wcShade = avatar.waistcoatColor === 'match_suit' ? suitShade : '#BFB49D';

  // Fit proportions (athletic V-taper baseline)
  const shoulderDelta = avatar.shoulder === 'structured' ? 3 : 0;
  const waistInset = avatar.fit === 'slim' ? 5 : avatar.fit === 'classic' ? -4 : 0;
  const legSpread = avatar.fit === 'slim' ? -2.5 : avatar.fit === 'classic' ? 3.5 : 0;

  // Lapel width multiplier
  const lapelW = avatar.lapelWidth === 'slim' ? 14 : avatar.lapelWidth === 'wide' ? 25 : 19.5;
  const isPeak = avatar.lapelStyle === 'peak';
  const isDB = avatar.jacketClosure === 'double_breasted';

  // Dynamic camera framing for Detail Zoom vs Full Body
  const targetViewBox = isDetailZoom
    ? zoomTarget === 'ankle'
      ? '82 415 176 162'
      : '74 128 192 204'
    : '0 0 340 580';

  const skyTop = isGolden ? '#E6B98A' : '#DCE7EB';
  const skyMid = isGolden ? '#F3D6B3' : '#EFECE3';
  const skyBot = isGolden ? '#F7E7CE' : '#F7F4EE';
  const hillBack = isGolden ? '#9C8D73' : '#96A694';
  const hillFront = isGolden ? '#6F7B5E' : '#657C64';
  const villaWall = isGolden ? '#E8CFAF' : '#ECE3D2';
  const villaArch = isGolden ? '#C5A27B' : '#D4C7B2';
  const floorTop = isGolden ? '#DEC3A1' : '#E5DCCB';
  const floorBot = isGolden ? '#CBB08E' : '#D7CCB9';

  const showTie = !isEvening && avatar.neckwearType !== 'none';
  const showWaistcoat = avatar.hasWaistcoat;

  return (
    <div
      className={`relative overflow-hidden select-none ${
        compact ? 'rounded-xl' : 'rounded-2xl'
      } ${className}`}
    >
      <motion.svg
        viewBox={targetViewBox}
        animate={{ viewBox: targetViewBox }}
        preserveAspectRatio="xMidYMid slice"
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full block"
        role="img"
        aria-label="Geanimeerde trouwpak avatar bij Villa Castelletto"
      >
        <defs>
          {/* Sky & Tuscan atmosphere */}
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="52%" stopColor={skyMid} />
            <stop offset="100%" stopColor={skyBot} />
          </linearGradient>

          <radialGradient id={`sun-${uid}`} cx={isGolden ? '82%' : '22%'} cy={isGolden ? '28%' : '14%'} r="46%">
            <stop offset="0%" stopColor={isGolden ? '#FFE0A3' : '#FFFDF5'} stopOpacity={isGolden ? 0.85 : 0.7} />
            <stop offset="55%" stopColor={isGolden ? '#F6C281' : '#FAF3DE'} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={floorTop} />
            <stop offset="100%" stopColor={floorBot} />
          </linearGradient>

          {/* Suit fabric pattern + weave texture */}
          <pattern
            id={`suitpat-${uid}`}
            width={avatar.pattern === 'check' ? 18 : 10}
            height={avatar.pattern === 'check' ? 18 : 10}
            patternUnits="userSpaceOnUse"
          >
            <rect width="20" height="20" fill={suitColor} />
            {avatar.pattern === 'herringbone' && (
              <path
                d="M0 5 L5 0 L10 5 M0 10 L5 5 L10 10"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.1"
                strokeWidth="0.9"
              />
            )}
            {avatar.pattern === 'check' && (
              <path
                d="M0 9 H18 M9 0 V18"
                fill="none"
                stroke="#E8DFC8"
                strokeOpacity="0.2"
                strokeWidth="0.7"
              />
            )}
            {avatar.fabricTexture === 'slub_blend' && (
              <path d="M0 3 H7 M3 7 H10" stroke="#ffffff" strokeOpacity="0.11" strokeWidth="0.8" />
            )}
            {avatar.fabricTexture === 'linen_crisp' && (
              <path d="M0 2 H10 M2 6 H9" stroke="#000000" strokeOpacity="0.12" strokeWidth="0.7" />
            )}
            {avatar.fabricTexture === 'matte_weave' && (
              <>
                <path d="M0 2.5 H10 M0 7.5 H10" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="0.7" />
                <path d="M2.5 0 V10 M7.5 0 V10" stroke="#000000" strokeOpacity="0.12" strokeWidth="0.7" />
              </>
            )}
          </pattern>

          {/* Subtle sheen overlay for mohair or lighting */}
          <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0%"
              stopColor={isGolden ? '#FFE6B8' : '#FFFFFF'}
              stopOpacity={avatar.fabricTexture === 'subtle_sheen' ? 0.24 : 0.12}
            />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.24" />
          </linearGradient>

          {/* Tie texture pattern */}
          <pattern id={`tiepat-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill={avatar.tieColor} />
            {avatar.tieTexture === 'grenadine' && (
              <>
                <path d="M0 2 H6 M0 5 H6" stroke="#000000" strokeOpacity="0.12" strokeWidth="0.7" />
                <path d="M2 0 V6 M5 0 V6" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.7" />
              </>
            )}
            {avatar.tieTexture === 'shantung' && (
              <path d="M0 2 H4 M2 5 H6" stroke="#000000" strokeOpacity="0.14" strokeWidth="0.8" />
            )}
            {avatar.tieTexture === 'satin' && (
              <path d="M0 6 L6 0" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
            )}
          </pattern>

          {/* Portrait head clip */}
          <clipPath id={`headclip-${uid}`}>
            <ellipse cx="170" cy="86" rx="22" ry="27" />
          </clipPath>
        </defs>

        {/* === 1. TUSCAN VILLA CASTELLETTO BACKDROP === */}
        <rect width="340" height="580" fill={`url(#sky-${uid})`} />
        <rect width="340" height="580" fill={`url(#sun-${uid})`} />

        {/* Soft rolling Tuscan hills */}
        <path d="M0 372 Q85 332 180 358 Q265 382 340 342 V460 H0 Z" fill={hillBack} fillOpacity="0.45" />
        <path d="M0 402 Q110 368 220 392 Q295 408 340 385 V465 H0 Z" fill={hillFront} fillOpacity="0.52" />

        {/* Stylized Villa Castelletto sandstone arch facade */}
        <g opacity={compact ? 0.55 : 0.78}>
          <rect x="44" y="138" width="252" height="320" rx="4" fill={villaWall} />
          <path d="M84 458 V238 Q84 166 170 166 Q256 166 256 238 V458 Z" fill={`url(#sky-${uid})`} />
          <path
            d="M84 458 V238 Q84 166 170 166 Q256 166 256 238 V458"
            fill="none"
            stroke={villaArch}
            strokeWidth="7"
          />
          {/* Subtle limestone cornice */}
          <rect x="36" y="132" width="268" height="10" rx="2" fill={villaArch} />
        </g>

        {/* Iconic Tuscan Cypress silhouettes */}
        <g fill={isGolden ? '#2B3E2B' : '#233D2C'} opacity="0.82">
          <path d="M28 455 Q18 395 23 325 Q28 272 34 252 Q40 272 45 325 Q50 395 40 455 Z" />
          <path d="M58 455 Q52 415 55 368 Q59 332 63 318 Q67 332 71 368 Q74 415 68 455 Z" opacity="0.65" />
          <path d="M300 455 Q290 392 295 320 Q301 268 308 244 Q315 268 320 320 Q325 392 316 455 Z" />
          <path d="M276 455 Q271 420 273 376 Q277 345 280 332 Q283 345 287 376 Q289 420 284 455 Z" opacity="0.6" />
        </g>

        {/* Sandstone terrace floor */}
        <rect x="0" y="456" width="340" height="124" fill={`url(#floor-${uid})`} />
        <line x1="0" y1="456" x2="340" y2="456" stroke="#C7BA9E" strokeWidth="1.5" />
        {/* Terrace stone perspective lines */}
        <path
          d="M0 495 H340 M0 538 H340 M95 456 L45 580 M245 456 L295 580"
          stroke="#BFA98B"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* Ground cast shadow beneath groom */}
        <ellipse cx="170" cy="544" rx="64" ry="11" fill="#2A241D" fillOpacity="0.22" />

        {/* === 2. ANIMATED GROOM FIGURE (subtle breathing & poise) === */}
        <motion.g
          animate={{ y: [0, -1.6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* --- SHOES & ANKLES --- */}
          {/* Left & Right Ankles / Socks */}
          <g>
            {/* Left leg ankle (viewer left) */}
            <rect
              x="130"
              y="495"
              width="21"
              height="32"
              fill={avatar.socks === 'no_show' ? avatar.skinTone : '#1D2D23'}
            />
            {/* Right leg ankle (viewer right) */}
            <rect
              x="189"
              y="495"
              width="21"
              height="32"
              fill={avatar.socks === 'no_show' ? avatar.skinTone : '#1D2D23'}
            />
            {avatar.socks === 'dark_over_calf' && (
              <g stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.8">
                <line x1="136" y1="498" x2="136" y2="524" />
                <line x1="143" y1="498" x2="143" y2="524" />
                <line x1="196" y1="498" x2="196" y2="524" />
                <line x1="203" y1="498" x2="203" y2="524" />
              </g>
            )}
          </g>

          {/* Left Shoe (viewer left) */}
          <g>
            <path
              d="M126 520 Q138 518 153 522 Q156 534 150 543 Q132 548 114 544 Q106 540 112 531 Q118 524 126 520 Z"
              fill={avatar.shoeColor}
              stroke="#1B100A"
              strokeWidth="1.1"
            />
            {/* Sole */}
            <path d="M111 542 Q132 547 151 542 L150 546 Q131 551 112 546 Z" fill="#1C110B" />
            {/* Shoe model detail */}
            {avatar.shoeType === 'loafer' && (
              <path
                d="M122 527 Q135 530 146 527"
                fill="none"
                stroke="#C5A567"
                strokeOpacity="0.6"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
            {avatar.shoeType === 'oxford' && (
              <>
                <path d="M117 535 Q129 536 138 539" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
                <path d="M132 523 L142 524 M131 527 L141 528" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1" />
              </>
            )}
            {avatar.shoeType === 'monk' && (
              <>
                <rect x="128" y="524" width="6" height="4" rx="0.8" fill="none" stroke="#C5A567" strokeWidth="1.2" />
                <rect x="123" y="530" width="6" height="4" rx="0.8" fill="none" stroke="#C5A567" strokeWidth="1.2" />
              </>
            )}
          </g>

          {/* Right Shoe (viewer right) */}
          <g>
            <path
              d="M214 520 Q202 518 187 522 Q184 534 190 543 Q208 548 226 544 Q234 540 228 531 Q222 524 214 520 Z"
              fill={avatar.shoeColor}
              stroke="#1B100A"
              strokeWidth="1.1"
            />
            <path d="M189 542 Q208 547 229 542 L228 546 Q209 551 190 546 Z" fill="#1C110B" />
            {avatar.shoeType === 'loafer' && (
              <path
                d="M194 527 Q205 530 218 527"
                fill="none"
                stroke="#C5A567"
                strokeOpacity="0.6"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
            {avatar.shoeType === 'oxford' && (
              <>
                <path d="M223 535 Q211 536 202 539" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
                <path d="M198 523 L208 524 M199 527 L209 528" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1" />
              </>
            )}
            {avatar.shoeType === 'monk' && (
              <>
                <rect x="206" y="524" width="6" height="4" rx="0.8" fill="none" stroke="#C5A567" strokeWidth="1.2" />
                <rect x="211" y="530" width="6" height="4" rx="0.8" fill="none" stroke="#C5A567" strokeWidth="1.2" />
              </>
            )}
          </g>

          {/* --- TROUSERS (PANTALON) --- */}
          <g>
            {(() => {
              const riseY = avatar.trouserRise === 'high' ? 290 : 300;
              const hemY = avatar.trouserBreak === 'slight' ? 520 : 509;
              const outL = 123 - legSpread * 0.5;
              const inL = 158 + legSpread * 0.35;
              const inR = 182 - legSpread * 0.35;
              const outR = 217 + legSpread * 0.5;
              return (
                <>
                  {/* Main trouser body */}
                  <path
                    d={`M${124 + waistInset * 0.5} ${riseY} H${216 - waistInset * 0.5} L${223 + legSpread * 0.4} 348 L${outR} ${hemY} H${inR} L170 356 L${inL} ${hemY} H${outL} L${117 - legSpread * 0.4} 348 Z`}
                    fill={`url(#suitpat-${uid})`}
                    stroke={suitShade}
                    strokeWidth="1.1"
                  />
                  {/* Shading overlay */}
                  <path
                    d={`M${124 + waistInset * 0.5} ${riseY} H${216 - waistInset * 0.5} L${223 + legSpread * 0.4} 348 L${outR} ${hemY} H${inR} L170 356 L${inL} ${hemY} H${outL} L${117 - legSpread * 0.4} 348 Z`}
                    fill={`url(#sheen-${uid})`}
                  />

                  {/* Center crease / single pleat lines */}
                  {avatar.pleats === 'single' ? (
                    <>
                      <path d={`M143 ${riseY + 12} L141 380 L140 ${hemY - 4}`} stroke="#FAF6EE" strokeOpacity="0.22" strokeWidth="1.3" fill="none" />
                      <path d={`M146 ${riseY + 12} L145 ${riseY + 42}`} stroke="#000000" strokeOpacity="0.26" strokeWidth="1.1" fill="none" />
                      <path d={`M197 ${riseY + 12} L199 380 L200 ${hemY - 4}`} stroke="#FAF6EE" strokeOpacity="0.22" strokeWidth="1.3" fill="none" />
                      <path d={`M194 ${riseY + 12} L195 ${riseY + 42}`} stroke="#000000" strokeOpacity="0.26" strokeWidth="1.1" fill="none" />
                    </>
                  ) : (
                    <>
                      <line x1="141" y1={riseY + 38} x2="140" y2={hemY - 4} stroke="#FAF6EE" strokeOpacity="0.16" strokeWidth="1" />
                      <line x1="199" y1={riseY + 38} x2="200" y2={hemY - 4} stroke="#FAF6EE" strokeOpacity="0.16" strokeWidth="1" />
                    </>
                  )}

                  {/* Slight break horizontal drape shadow */}
                  {avatar.trouserBreak === 'slight' && (
                    <>
                      <path d={`M${outL + 2} ${hemY - 8} Q140 ${hemY - 3} ${inL - 2} ${hemY - 7}`} fill="none" stroke="#000000" strokeOpacity="0.32" strokeWidth="1.6" />
                      <path d={`M${inR + 2} ${hemY - 7} Q200 ${hemY - 3} ${outR - 2} ${hemY - 8}`} fill="none" stroke="#000000" strokeOpacity="0.32" strokeWidth="1.6" />
                    </>
                  )}

                  {/* 4.5cm Trouser Cuffs (Turn-up) */}
                  {avatar.trouserCuff && (
                    <>
                      <rect
                        x={outL - 1}
                        y={hemY - 14}
                        width={inL - outL + 2}
                        height="14"
                        rx="1"
                        fill={suitShade}
                        fillOpacity="0.58"
                        stroke="#FAF6EE"
                        strokeOpacity="0.2"
                        strokeWidth="0.8"
                      />
                      <rect
                        x={inR - 1}
                        y={hemY - 14}
                        width={outR - inR + 2}
                        height="14"
                        rx="1"
                        fill={suitShade}
                        fillOpacity="0.58"
                        stroke="#FAF6EE"
                        strokeOpacity="0.2"
                        strokeWidth="0.8"
                      />
                    </>
                  )}

                  {/* Waistband: Side Adjusters vs Belt (visible in waistcoat_only / evening / 2-piece) */}
                  <rect
                    x={124 + waistInset * 0.5}
                    y={riseY}
                    width={92 - waistInset}
                    height="12"
                    fill={suitShade}
                  />
                  {avatar.hasBelt ? (
                    <>
                      <rect
                        x={124 + waistInset * 0.5}
                        y={riseY + 2}
                        width={92 - waistInset}
                        height="8"
                        fill={avatar.shoeColor || '#3B271C'}
                      />
                      <rect
                        x="164"
                        y={riseY + 1}
                        width="12"
                        height="10"
                        rx="1.5"
                        fill="none"
                        stroke="#C5A567"
                        strokeWidth="1.6"
                      />
                    </>
                  ) : (
                    avatar.sideAdjusters && (
                      <>
                        {/* Subtle gold/steel side adjuster buckles */}
                        <rect x={125 + waistInset * 0.5} y={riseY + 3.5} width="12" height="5" rx="1" fill={suitColor} stroke="#C5A567" strokeWidth="1" />
                        <rect x={203 - waistInset * 0.5} y={riseY + 3.5} width="12" height="5" rx="1" fill={suitColor} stroke="#C5A567" strokeWidth="1" />
                      </>
                    )
                  )}
                </>
              );
            })()}
          </g>

          {/* --- HANDS & ARMS --- */}
          {/* Right arm (viewer left) & Left arm (viewer right — wears Tissot watch!) */}
          <g>
            {/* Hands */}
            <path d="M88 326 Q85 344 92 356 Q99 358 103 345 L102 326 Z" fill={avatar.skinTone} stroke="#00000018" strokeWidth="0.8" />
            <path d="M252 326 Q255 344 248 356 Q241 358 237 345 L238 326 Z" fill={avatar.skinTone} stroke="#00000018" strokeWidth="0.8" />

            {isJacketOff ? (
              <>
                {/* Crisp Dress Shirt Sleeves */}
                {/* Viewer left sleeve (groom's right arm) */}
                <path
                  d={
                    isEvening
                      ? 'M116 146 L94 162 L85 266 L106 270 L118 196 Z'
                      : 'M116 146 L94 162 L85 316 L105 318 L118 196 Z'
                  }
                  fill={avatar.shirtColor}
                  stroke="#D6CFC2"
                  strokeWidth="1"
                />
                {/* Viewer right sleeve (groom's left arm) */}
                <path
                  d={
                    isEvening
                      ? 'M224 146 L246 162 L255 266 L234 270 L222 196 Z'
                      : 'M224 146 L246 162 L255 316 L235 318 L222 196 Z'
                  }
                  fill={avatar.shirtColor}
                  stroke="#D6CFC2"
                  strokeWidth="1"
                />
                {/* Bare forearms in evening rolled-sleeve mode */}
                {isEvening && (
                  <>
                    <path d="M86 266 L89 328 L102 328 L105 270 Z" fill={avatar.skinTone} />
                    <path d="M254 266 L251 328 L238 328 L235 270 Z" fill={avatar.skinTone} />
                    {/* Neatly rolled cuff folds */}
                    <rect x="83" y="256" width="24" height="11" rx="2" fill={avatar.shirtColor} stroke="#C7BEB0" strokeWidth="1" />
                    <rect x="233" y="256" width="24" height="11" rx="2" fill={avatar.shirtColor} stroke="#C7BEB0" strokeWidth="1" />
                  </>
                )}
                {/* Shirt cuffs when sleeves are down (waistcoat_only) */}
                {!isEvening && (
                  <>
                    <rect x="85" y="311" width="20" height="13" rx="2" fill={avatar.shirtColor} stroke="#C7BEB0" strokeWidth="1" />
                    <rect x="235" y="311" width="20" height="13" rx="2" fill={avatar.shirtColor} stroke="#C7BEB0" strokeWidth="1" />
                    {avatar.cuffs === 'double' && (
                      <>
                        <circle cx="88" cy="318" r="2.2" fill="#C5A567" />
                        <circle cx="252" cy="318" r="2.2" fill="#C5A567" />
                      </>
                    )}
                  </>
                )}
                {/* Tissot Le Locle Two-Tone Watch on Groom's Left Wrist (viewer right!) */}
                {avatar.watch === 'two_tone_dress' && (
                  <g>
                    <rect x="236" y="320" width="17" height="7.5" rx="2" fill="#C4C9CC" stroke="#C5A567" strokeWidth="1.2" />
                    <circle cx="245" cy="323.8" r="4.8" fill="#FAF7F1" stroke="#C5A567" strokeWidth="1.5" />
                    <line x1="245" y1="323.8" x2="245" y2="321" stroke="#1C1F1D" strokeWidth="0.9" />
                    <line x1="245" y1="323.8" x2="247.5" y2="324.5" stroke="#1C1F1D" strokeWidth="0.8" />
                  </g>
                )}
              </>
            ) : (
              <>
                {/* Full Suit Jacket Sleeves */}
                <path
                  d={`M${112 - shoulderDelta} 145 L${92 - shoulderDelta} 164 L84 313 L106 315 L118 202 Z`}
                  fill={`url(#suitpat-${uid})`}
                  stroke={suitShade}
                  strokeWidth="1.1"
                />
                <path
                  d={`M${228 + shoulderDelta} 145 L${248 + shoulderDelta} 164 L256 313 L234 315 L222 202 Z`}
                  fill={`url(#suitpat-${uid})`}
                  stroke={suitShade}
                  strokeWidth="1.1"
                />
                {/* 1 cm crisp shirt cuff peek */}
                <rect x="86" y="313" width="18" height="10" rx="1.5" fill={avatar.shirtColor} stroke="#D5CCC0" strokeWidth="0.8" />
                <rect x="236" y="313" width="18" height="10" rx="1.5" fill={avatar.shirtColor} stroke="#D5CCC0" strokeWidth="0.8" />
                {avatar.cuffs === 'double' && (
                  <circle cx="251" cy="318" r="2" fill="#C5A567" />
                )}
                {/* Subtle Tissot watch peeking under left cuff */}
                {avatar.watch === 'two_tone_dress' && (
                  <g>
                    <rect x="237" y="321" width="16" height="5.5" rx="1.5" fill="#C4C9CC" stroke="#C5A567" strokeWidth="1" />
                    <circle cx="245" cy="323.5" r="3.6" fill="#FAF7F1" stroke="#C5A567" strokeWidth="1.2" />
                  </g>
                )}
                {/* Surgeon's cuff sleeve buttons */}
                {[296, 302, 308].map((y) => (
                  <React.Fragment key={y}>
                    <circle cx="88" cy={y} r="1.5" fill={avatar.buttonColor} />
                    <circle cx="252" cy={y} r="1.5" fill={avatar.buttonColor} />
                  </React.Fragment>
                ))}
              </>
            )}
          </g>

          {/* --- SHIRT TORSO, COLLAR & NECKWEAR --- */}
          <g>
            {/* Shirt front torso */}
            <path
              d={`M116 146 Q170 132 224 146 L${216 - waistInset * 0.5} 296 H${124 + waistInset * 0.5} Z`}
              fill={avatar.shirtColor}
              stroke="#DDD4C5"
              strokeWidth="0.9"
            />

            {/* Shirt center placket buttons (visible in evening open collar or 2-pc jacket off) */}
            <line x1="170" y1="158" x2="170" y2="294" stroke="#E2DACB" strokeWidth="0.8" />
            {[182, 206, 230, 254, 276].map((y) => (
              <circle key={y} cx="170" cy={y} r="1.6" fill="#EAE4D8" stroke="#C8BEA9" strokeWidth="0.6" />
            ))}

            {/* Neck skin */}
            <path d="M155 112 V146 Q170 158 185 146 V112 Z" fill={avatar.skinTone} />
            <path d="M155 112 Q170 124 185 112 V120 Q170 130 155 120 Z" fill="#000000" fillOpacity="0.14" />

            {/* Evening unbuttoned V skin reveal */}
            {isEvening && (
              <path d="M157 136 L170 170 L183 136 Z" fill={avatar.skinTone} />
            )}

            {/* Shirt Collar (Semi-Spread vs Cutaway) */}
            {isEvening ? (
              <>
                <path d="M154 132 L144 156 L160 152 L162 138 Z" fill={avatar.shirtColor} stroke="#CFC6B6" strokeWidth="1" />
                <path d="M186 132 L196 156 L180 152 L178 138 Z" fill={avatar.shirtColor} stroke="#CFC6B6" strokeWidth="1" />
              </>
            ) : avatar.collar === 'cutaway' ? (
              <>
                <path d="M154 134 L132 150 L146 154 L167 146 Z" fill={avatar.shirtColor} stroke="#CFC6B6" strokeWidth="1" />
                <path d="M186 134 L208 150 L194 154 L173 146 Z" fill={avatar.shirtColor} stroke="#CFC6B6" strokeWidth="1" />
              </>
            ) : (
              <>
                <path d="M154 134 L142 158 L156 156 L167 146 Z" fill={avatar.shirtColor} stroke="#CFC6B6" strokeWidth="1" />
                <path d="M186 134 L198 158 L184 156 L173 146 Z" fill={avatar.shirtColor} stroke="#CFC6B6" strokeWidth="1" />
              </>
            )}

            {/* Neckwear: Grenadine/Shantung/Satin Tie OR Bow Tie */}
            {showTie && avatar.neckwearType === 'tie' && (
              <g>
                {/* Tie blade */}
                <path
                  d="M165 154 H175 L181 268 L170 286 L159 268 Z"
                  fill={`url(#tiepat-${uid})`}
                  stroke="#9C8E75"
                  strokeWidth="0.8"
                />
                {/* Tie knot + sartorial dimple */}
                <path
                  d="M163 144 H177 L174 156 H166 Z"
                  fill={avatar.tieColor}
                  stroke="#9C8E75"
                  strokeWidth="0.8"
                />
                <path d="M170 156 L170 166" stroke="#7A6D57" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            )}

            {showTie && avatar.neckwearType === 'bowtie' && (
              <g>
                <path
                  d="M150 142 Q159 138 166 148 Q159 158 150 154 Q147 148 150 142 Z"
                  fill={`url(#tiepat-${uid})`}
                  stroke="#9C8E75"
                  strokeWidth="0.9"
                />
                <path
                  d="M190 142 Q181 138 174 148 Q181 158 190 154 Q193 148 190 142 Z"
                  fill={`url(#tiepat-${uid})`}
                  stroke="#9C8E75"
                  strokeWidth="0.9"
                />
                <rect x="166" y="144" width="8" height="8" rx="1.5" fill={avatar.tieColor} stroke="#9C8E75" strokeWidth="0.9" />
              </g>
            )}
          </g>

          {/* --- WAISTCOAT (GILET) --- */}
          {showWaistcoat && (
            <g>
              {avatar.waistcoatStyle === 'double' ? (
                <path
                  d={`M124 146 L146 144 L170 212 L194 144 L216 146 L${218 - waistInset * 0.5} 296 L170 306 L${122 + waistInset * 0.5} 296 Z`}
                  fill={wcColor}
                  stroke={wcShade}
                  strokeWidth="1.1"
                />
              ) : (
                <path
                  d={`M124 146 L146 144 L170 220 L194 144 L216 146 L${218 - waistInset * 0.5} 295 L182 306 L170 295 L158 306 L${122 + waistInset * 0.5} 295 Z`}
                  fill={wcColor}
                  stroke={wcShade}
                  strokeWidth="1.1"
                />
              )}
              {/* Optional subtle waistcoat lapel */}
              {avatar.waistcoatLapel && (
                <>
                  <path d="M146 144 L158 184 L170 214 L152 198 L138 154 Z" fill={wcShade} fillOpacity="0.65" />
                  <path d="M194 144 L182 184 L170 214 L188 198 L202 154 Z" fill={wcShade} fillOpacity="0.65" />
                </>
              )}
              {/* Waistcoat welt pockets */}
              <line x1="133" y1="268" x2="154" y2="271" stroke={wcShade} strokeWidth="1.6" />
              <line x1="207" y1="268" x2="186" y2="271" stroke={wcShade} strokeWidth="1.6" />
              {/* Waistcoat buttons */}
              {avatar.waistcoatStyle === 'double' ? (
                [230, 250, 270].map((y) => (
                  <React.Fragment key={y}>
                    <circle cx="158" cy={y} r="2.3" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.6" />
                    <circle cx="182" cy={y} r="2.3" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.6" />
                  </React.Fragment>
                ))
              ) : (
                [228, 244, 260, 276, 290].map((y, idx) => (
                  <circle
                    key={y}
                    cx="170"
                    cy={y}
                    r="2.2"
                    fill={avatar.buttonColor}
                    fillOpacity={idx === 4 ? 0.55 : 1}
                    stroke="#ffffff33"
                    strokeWidth="0.6"
                  />
                ))
              )}
            </g>
          )}

          {/* --- SUIT JACKET (COLBERT) --- */}
          {!isJacketOff && (
            <g>
              {/* Main jacket front panels */}
              <path
                d={`M145 138 L${110 - shoulderDelta} 147 Q${106 - shoulderDelta} 166 112 204 L${121 + waistInset} 256 L113 332 Q142 338 164 334 L170 304 L176 334 Q198 338 227 332 L219 256 L228 204 Q${234 + shoulderDelta} 166 ${230 + shoulderDelta} 147 L195 138 L170 ${isDB ? 236 : 244} Z`}
                fill={`url(#suitpat-${uid})`}
                stroke={suitShade}
                strokeWidth="1.2"
              />
              {/* Subtle lighting sheen on jacket */}
              <path
                d={`M145 138 L${110 - shoulderDelta} 147 Q${106 - shoulderDelta} 166 112 204 L${121 + waistInset} 256 L113 332 Q142 338 164 334 L170 304 L176 334 Q198 338 227 332 L219 256 L228 204 Q${234 + shoulderDelta} 166 ${230 + shoulderDelta} 147 L195 138 L170 ${isDB ? 236 : 244} Z`}
                fill={`url(#sheen-${uid})`}
              />

              {/* Jacket Lapels — Peak vs Notch & Width (Slim / Classic / Wide) */}
              {isPeak || isDB ? (
                <>
                  {/* Viewer-left Peak Lapel */}
                  <path
                    d={`M145 138 L138 166 L${140 - lapelW} 157 L${146 - lapelW * 0.45} 206 L170 ${isDB ? 242 : 246} L150 162 Z`}
                    fill={suitColor}
                    stroke={suitShade}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  {/* Viewer-right Peak Lapel (groom's left lapel) */}
                  <path
                    d={`M195 138 L202 166 L${200 + lapelW} 157 L${194 + lapelW * 0.45} 206 L170 ${isDB ? 242 : 246} L190 162 Z`}
                    fill={suitColor}
                    stroke={suitShade}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </>
              ) : (
                <>
                  {/* Viewer-left Notch Lapel */}
                  <path
                    d={`M145 138 L137 162 L145 168 L${144 - lapelW} 178 L${149 - lapelW * 0.35} 214 L170 246 L150 162 Z`}
                    fill={suitColor}
                    stroke={suitShade}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  {/* Viewer-right Notch Lapel */}
                  <path
                    d={`M195 138 L203 162 L195 168 L${196 + lapelW} 178 L${191 + lapelW * 0.35} 214 L170 246 L190 162 Z`}
                    fill={suitColor}
                    stroke={suitShade}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </>
              )}

              {/* Subtle AMF pick-stitching highlight along lapel */}
              <path
                d={`M${198 + lapelW * 0.72} 174 L174 242`}
                stroke="#FAF6EE"
                strokeOpacity="0.16"
                strokeWidth="0.9"
                strokeDasharray="2 2.5"
              />

              {/* Jacket Front Buttons */}
              {isDB ? (
                <>
                  {[236, 260, 284].map((y) => (
                    <React.Fragment key={y}>
                      <circle cx="155" cy={y} r="3.2" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
                      <circle cx="185" cy={y} r="3.2" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
                    </React.Fragment>
                  ))}
                </>
              ) : avatar.jacketClosure === 'single_1btn' ? (
                <circle cx="170" cy="256" r="3.5" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
              ) : avatar.jacketClosure === 'single_3roll2' ? (
                <>
                  <circle cx="166" cy="233" r="2.2" fill={avatar.buttonColor} fillOpacity="0.55" />
                  <circle cx="170" cy="252" r="3.4" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
                  <circle cx="170" cy="276" r="3.4" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
                </>
              ) : (
                <>
                  <circle cx="170" cy="250" r="3.4" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
                  <circle cx="170" cy="275" r="3.4" fill={avatar.buttonColor} stroke="#ffffff33" strokeWidth="0.7" />
                </>
              )}

              {/* Hip Pockets: Flap / Jetted / Patch */}
              {avatar.pockets === 'flap' && (
                <>
                  <rect x="122" y="286" width="28" height="9" rx="1.5" fill={suitShade} stroke="#ffffff1e" strokeWidth="0.7" />
                  <rect x="190" y="286" width="28" height="9" rx="1.5" fill={suitShade} stroke="#ffffff1e" strokeWidth="0.7" />
                </>
              )}
              {avatar.pockets === 'jetted' && (
                <>
                  <line x1="122" y1="289" x2="150" y2="289" stroke={suitShade} strokeWidth="2.4" strokeLinecap="round" />
                  <line x1="190" y1="289" x2="218" y2="289" stroke={suitShade} strokeWidth="2.4" strokeLinecap="round" />
                </>
              )}
              {avatar.pockets === 'patch' && (
                <>
                  <path d="M122 280 H150 V306 Q150 314 142 314 H130 Q122 314 122 306 Z" fill={suitShade} fillOpacity="0.65" stroke="#ffffff24" strokeWidth="0.9" />
                  <path d="M190 280 H218 V306 Q218 314 210 314 H198 Q190 314 190 306 Z" fill={suitShade} fillOpacity="0.65" stroke="#ffffff24" strokeWidth="0.9" />
                </>
              )}

              {/* Breast Pocket (groom's left chest = viewer right) + Pocket Square */}
              <g>
                {avatar.pocketSquare === 'ivory_fold' && (
                  <rect
                    x="194"
                    y="196"
                    width="22"
                    height="7"
                    rx="1"
                    fill={avatar.pocketSquareColor || '#FAF6EE'}
                    stroke="#DDD4C5"
                    strokeWidth="0.6"
                    transform="rotate(-5 205 200)"
                  />
                )}
                {avatar.pocketSquare === 'silk_puff' && (
                  <path
                    d="M195 203 Q197 190 204 195 Q210 188 216 202 Z"
                    fill={avatar.pocketSquareColor || '#DCE2D5'}
                    stroke="#C5A567"
                    strokeWidth="0.6"
                  />
                )}
                {avatar.breastPocket === 'barchetta' ? (
                  <path
                    d="M191 203 Q205 198 220 202 L219 206 Q205 202 192 207 Z"
                    fill={suitShade}
                    stroke="#ffffff25"
                    strokeWidth="0.6"
                  />
                ) : (
                  <rect x="192" y="201" width="27" height="4.5" fill={suitShade} stroke="#ffffff25" strokeWidth="0.6" />
                )}
              </g>

              {/* Boutonniere (Corsage) on Groom's Left Lapel (viewer right) */}
              {avatar.flowerStyle !== 'none' && (
                <g transform="translate(198, 174)">
                  {/* Stem tucked into lapel buttonhole */}
                  <path d="M1 4 L-2 15" stroke="#688062" strokeWidth="1.8" strokeLinecap="round" />
                  {(avatar.flowerStyle === 'olive_white' || avatar.flowerStyle === 'warm_accent') && (
                    <>
                      <ellipse cx="-6" cy="2" rx="6" ry="2.4" fill="#8FA88B" transform="rotate(-38 -6 2)" />
                      <ellipse cx="7" cy="0" rx="6" ry="2.3" fill="#7C9878" transform="rotate(28 7 0)" />
                      <ellipse cx="5" cy="9" rx="4.5" ry="2" fill="#9BB396" transform="rotate(14 5 9)" />
                    </>
                  )}
                  <circle
                    cx="1"
                    cy="2"
                    r="6.2"
                    fill={avatar.flowerStyle === 'warm_accent' ? '#F3DEC5' : '#FAF8F4'}
                    stroke="#E1D8C6"
                    strokeWidth="0.7"
                  />
                  <circle
                    cx="1"
                    cy="2"
                    r="3.5"
                    fill={avatar.flowerStyle === 'warm_accent' ? '#D9926A' : '#ECE8DF'}
                  />
                  <circle cx="1" cy="2" r="1.6" fill="#FFFFFF" />
                </g>
              )}
            </g>
          )}

          {/* --- HEAD, HAIR, SIDEBURNS & OPTIONAL SUNGLASSES --- */}
          <g>
            {portraitPhoto && usePortraitHead ? (
              <g>
                <ellipse cx="170" cy="86" rx="23" ry="28" fill="#C5A567" />
                <image
                  href={portraitPhoto}
                  x="146"
                  y="56"
                  width="48"
                  height="60"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#headclip-${uid})`}
                />
                <ellipse cx="170" cy="86" rx="22" ry="27" fill="none" stroke="#C5A567" strokeWidth="1.5" />
              </g>
            ) : (
              <g>
                {/* Ears */}
                <ellipse cx="147" cy="90" rx="4.2" ry="7.2" fill={avatar.skinTone} stroke="#0000001c" strokeWidth="0.7" />
                <ellipse cx="193" cy="90" rx="4.2" ry="7.2" fill={avatar.skinTone} stroke="#0000001c" strokeWidth="0.7" />

                {/* Sculpted editorial head & strong athletic jawline */}
                <path
                  d="M148 76 Q148 56 170 56 Q192 56 192 76 L191 96 Q190 112 170 118 Q150 112 149 96 Z"
                  fill={avatar.skinTone}
                />
                {/* Subtle cheek / jawline shadow */}
                <path
                  d="M170 56 Q192 56 192 76 L191 96 Q190 112 170 118 Q182 110 183 93 L184 74 Q183 62 170 56 Z"
                  fill="#000000"
                  fillOpacity="0.07"
                />

                {/* Eyebrows */}
                <path d="M155 81 Q161 78.5 166 80.5" fill="none" stroke="#2D221B" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M174 80.5 Q179 78.5 185 81" fill="none" stroke="#2D221B" strokeWidth="2.1" strokeLinecap="round" />

                {/* Eyes */}
                <circle cx="161" cy="87.5" r="2" fill="#231B16" />
                <circle cx="179" cy="87.5" r="2" fill="#231B16" />
                <circle cx="161.6" cy="86.9" r="0.6" fill="#FFFFFF" />
                <circle cx="179.6" cy="86.9" r="0.6" fill="#FFFFFF" />

                {/* Minimal editorial nose & confident warm smile */}
                <path d="M170 86 L168.5 96 Q170 97.5 172 96" fill="none" stroke="#000000" strokeOpacity="0.24" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M162 103.5 Q170 108.5 178 103.5" fill="none" stroke="#7A4E3C" strokeWidth="1.6" strokeLinecap="round" />

                {/* Sideburns (3 styles) */}
                {avatar.sideburns === 'taper_fade' && (
                  <>
                    <path d="M148 76 L151 76 L150 86 L148 84 Z" fill="#2A201A" fillOpacity="0.55" />
                    <path d="M192 76 L189 76 L190 86 L192 84 Z" fill="#2A201A" fillOpacity="0.55" />
                  </>
                )}
                {avatar.sideburns === 'mid_ear_classic' && (
                  <>
                    <path d="M148 75 L152 75 L151.5 92 L148.5 91 Z" fill="#2A201A" fillOpacity="0.82" />
                    <path d="M192 75 L188 75 L188.5 92 L191.5 91 Z" fill="#2A201A" fillOpacity="0.82" />
                  </>
                )}
                {avatar.sideburns === 'short_blunt' && (
                  <>
                    <rect x="148" y="75" width="3.5" height="8" fill="#2A201A" fillOpacity="0.85" />
                    <rect x="188.5" y="75" width="3.5" height="8" fill="#2A201A" fillOpacity="0.85" />
                  </>
                )}

                {/* Hair Styles */}
                {avatar.hairStyle === 'compact_curls' && (
                  <g fill="#2A201A">
                    <path d="M147 77 Q144 62 154 54 Q162 47 172 49 Q184 48 191 56 Q197 64 193 77 Q189 68 182 66 Q172 64 162 66 Q152 68 147 77 Z" />
                    {/* Sculpted curl texture circles */}
                    <circle cx="155" cy="58" r="6.5" />
                    <circle cx="164" cy="54" r="7" />
                    <circle cx="174" cy="53" r="7.2" />
                    <circle cx="184" cy="57" r="6.5" />
                    <circle cx="160" cy="61" r="5.2" fill="#372B23" />
                    <circle cx="171" cy="59" r="5.5" fill="#372B23" />
                    <circle cx="181" cy="61" r="5" fill="#372B23" />
                  </g>
                )}

                {avatar.hairStyle === 'short_textured' && (
                  <g fill="#2A201A">
                    <path d="M147 76 Q146 58 158 53 Q170 48 184 53 Q195 58 193 76 Q188 66 178 65 Q166 64 156 67 Z" />
                    <path d="M156 58 L164 53 M168 56 L176 52 M179 58 L186 55" stroke="#47382E" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                )}

                {avatar.hairStyle === 'classic_sidepart' && (
                  <g fill="#2A201A">
                    <path d="M147 77 Q146 57 160 52 Q176 48 190 56 Q195 63 193 77 Q188 66 172 64 Q158 63 153 70 Z" />
                    <path d="M158 55 Q162 61 156 66" fill="none" stroke={avatar.skinTone} strokeWidth="1.1" strokeOpacity="0.6" />
                  </g>
                )}

                {/* Optional Sunglasses */}
                {avatar.sunglasses !== 'none' && (
                  <g>
                    <rect
                      x="152"
                      y="82"
                      width="15"
                      height="10.5"
                      rx={avatar.sunglasses === 'tortoise' ? 3 : 5}
                      fill="#1D2B22"
                      fillOpacity="0.92"
                      stroke={avatar.sunglasses === 'tortoise' ? '#5E3A22' : '#C5A567'}
                      strokeWidth={avatar.sunglasses === 'tortoise' ? 2.1 : 1.3}
                    />
                    <rect
                      x="173"
                      y="82"
                      width="15"
                      height="10.5"
                      rx={avatar.sunglasses === 'tortoise' ? 3 : 5}
                      fill="#1D2B22"
                      fillOpacity="0.92"
                      stroke={avatar.sunglasses === 'tortoise' ? '#5E3A22' : '#C5A567'}
                      strokeWidth={avatar.sunglasses === 'tortoise' ? 2.1 : 1.3}
                    />
                    <path
                      d="M167 86 Q170 84 173 86"
                      fill="none"
                      stroke={avatar.sunglasses === 'tortoise' ? '#5E3A22' : '#C5A567'}
                      strokeWidth="1.5"
                    />
                    <line x1="155" y1="84" x2="159" y2="89" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.1" />
                    <line x1="176" y1="84" x2="180" y2="89" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.1" />
                  </g>
                )}
              </g>
            )}
          </g>
        </motion.g>
      </motion.svg>
    </div>
  );
};
