import React from 'react';
import { motion } from 'motion/react';
import { OilVisualType } from '../types/store';

interface ProductOilVisualProps {
  type: OilVisualType;
  className?: string;
  compact?: boolean;
}

const VISUAL_THEMES: Record<
  OilVisualType,
  {
    bgTop: string;
    bgBottom: string;
    liquidTop: string;
    liquidMid: string;
    liquidBottom: string;
    botanicalTitle: string;
    subtext: string;
    seedColorA: string;
    seedColorB: string;
  }
> = {
  mustard: {
    bgTop: '#EFE5CF',
    bgBottom: '#DDD0B5',
    liquidTop: '#EAB948',
    liquidMid: '#C98924',
    liquidBottom: '#8C5612',
    botanicalTitle: 'MUSTARD OIL',
    subtext: 'KACHI GHANI · COLD PRESSED',
    seedColorA: '#D5A033',
    seedColorB: '#4B3621',
  },
  groundnut: {
    bgTop: '#F3EBDC',
    bgBottom: '#E3D5BD',
    liquidTop: '#F2CE68',
    liquidMid: '#DDA739',
    liquidBottom: '#AE761F',
    botanicalTitle: 'GROUNDNUT OIL',
    subtext: 'WOOD PRESSED · UNREFINED',
    seedColorA: '#C79B68',
    seedColorB: '#9E6E42',
  },
  sesame: {
    bgTop: '#EDE4D3',
    bgBottom: '#DACBAE',
    liquidTop: '#E5AE44',
    liquidMid: '#BF7D26',
    liquidBottom: '#844D16',
    botanicalTitle: 'SESAME OIL',
    subtext: 'UNHULLED · HERITAGE PRESS',
    seedColorA: '#F5EFE1',
    seedColorB: '#2A231E',
  },
  coconut: {
    bgTop: '#EFF1EA',
    bgBottom: '#DEE2D5',
    liquidTop: '#FDFCF9',
    liquidMid: '#F1EFE6',
    liquidBottom: '#DCD8C8',
    botanicalTitle: 'COCONUT OIL',
    subtext: 'VIRGIN · RAW MILK EXTRACT',
    seedColorA: '#6E4C34',
    seedColorB: '#FAF8F2',
  },
  sunflower: {
    bgTop: '#F5EFE0',
    bgBottom: '#E7DCBF',
    liquidTop: '#F8E38B',
    liquidMid: '#E8C553',
    liquidBottom: '#C89B2E',
    botanicalTitle: 'SUNFLOWER OIL',
    subtext: 'FIRST PRESS · VITAMIN E RICH',
    seedColorA: '#35312C',
    seedColorB: '#E7B437',
  },
};

export const ProductOilVisual: React.FC<ProductOilVisualProps> = ({
  type,
  className = '',
  compact = false,
}) => {
  const theme = VISUAL_THEMES[type];
  const uid = `bottle-${type}-${compact ? 'sm' : 'lg'}`;

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{
        background: `radial-gradient(circle at 35% 22%, ${theme.bgTop} 0%, ${theme.bgBottom} 100%)`,
      }}
      role="img"
      aria-label={`Artisan glass bottle of Sagrahlay Foundation ${theme.botanicalTitle}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`${uid}-stone`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E9DFCB" />
            <stop offset="100%" stopColor="#D3C4A8" />
          </linearGradient>
          <linearGradient id={`${uid}-liquid`} x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor={theme.liquidTop} />
            <stop offset="55%" stopColor={theme.liquidMid} />
            <stop offset="100%" stopColor={theme.liquidBottom} />
          </linearGradient>
          <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
            <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.26" />
          </linearGradient>
          <linearGradient id={`${uid}-cork`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B6343" />
            <stop offset="55%" stopColor="#6B482E" />
            <stop offset="100%" stopColor="#4F341F" />
          </linearGradient>
          <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* Soft architectural daylight shadow */}
        <path
          d="M0 0 L150 0 L95 300 L0 300 Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        <ellipse
          cx="315"
          cy="72"
          rx="95"
          ry="95"
          fill="#183D2B"
          fillOpacity="0.035"
        />

        {/* Travertine stone plinth */}
        <rect x="34" y="232" width="332" height="36" rx="2" fill={`url(#${uid}-stone)`} />
        <rect x="34" y="232" width="332" height="2" fill="#F8F3E8" fillOpacity="0.6" />
        <rect x="34" y="266" width="332" height="4" fill="#795438" fillOpacity="0.14" />

        {/* Bottle cast shadow */}
        <ellipse
          cx="208"
          cy="242"
          rx="54"
          ry="9"
          fill="#3E2B1A"
          fillOpacity="0.22"
          filter={`url(#${uid}-shadow)`}
        />

        {/* Botanical branch backdrop silhouette */}
        <g stroke="#183D2B" strokeOpacity="0.16" strokeWidth="1.2" fill="none">
          <path d="M96 232 C98 180 112 135 142 96" />
          <path d="M112 178 C92 170 84 154 88 142 C100 148 110 162 112 178 Z" fill="#183D2B" fillOpacity="0.05" />
          <path d="M124 146 C140 138 148 122 144 110 C130 116 122 130 124 146 Z" fill="#183D2B" fillOpacity="0.05" />
        </g>

        {/* Artisan Apothecary Bottle */}
        <g>
          {/* Wooden stopper */}
          <rect x="181" y="34" width="38" height="17" rx="3" fill={`url(#${uid}-cork)`} />
          <rect x="186" y="48" width="28" height="10" rx="1" fill="#A67C52" />

          {/* Bottle neck */}
          <path
            d="M182 54 L218 54 L215 86 C215 95 245 104 247 124 L247 232 C247 238 242 242 236 242 L164 242 C158 242 153 238 153 232 L153 124 C155 104 185 95 185 86 Z"
            fill="#FFFFFF"
            fillOpacity="0.22"
            stroke="#795438"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />

          {/* Twine neck collar */}
          <path
            d="M183 68 Q200 72 217 68 M183 72 Q200 76 217 72 M183 76 Q200 80 217 76"
            stroke="#9E7954"
            strokeWidth="1.6"
            fill="none"
          />

          {/* Liquid Oil Body */}
          <path
            d="M158 128 C158 117 176 111 200 111 C224 111 242 117 242 128 L242 230 C242 235 238 238 233 238 L167 238 C162 238 158 235 158 230 Z"
            fill={`url(#${uid}-liquid)`}
          />
          {/* Meniscus shine */}
          <ellipse
            cx="200"
            cy="115"
            rx="34"
            ry="4"
            fill="#FFFFFF"
            fillOpacity="0.32"
          />

          {/* Glass specular overlay */}
          <path
            d="M156 124 C158 104 185 95 185 86 L185 55 L215 55 L215 86 C215 95 242 104 244 124 L244 232 C244 237 240 240 235 240 L165 240 C160 240 156 237 156 232 Z"
            fill={`url(#${uid}-glass)`}
          />

          {/* Crisp Left Vertical Glass Highlight */}
          <rect x="164" y="128" width="6" height="96" rx="3" fill="#FFFFFF" fillOpacity="0.34" />

          {/* Sagrahlay Paper Label */}
          <rect
            x="161"
            y="138"
            width="78"
            height="82"
            rx="1.5"
            fill="#F8F3E8"
            stroke="#D9A441"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <rect
            x="165"
            y="142"
            width="70"
            height="74"
            fill="none"
            stroke="#183D2B"
            strokeOpacity="0.22"
            strokeWidth="0.6"
          />
          <text
            x="200"
            y="156"
            textAnchor="middle"
            fontSize="5.2"
            letterSpacing="1.6"
            fill="#795438"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            SAGRAHLAY
          </text>
          {/* Minimal botanical emblem on label */}
          <path
            d="M200 162 C203 166 203 171 200 174 C197 171 197 166 200 162 Z"
            fill="#183D2B"
          />
          <path
            d="M200 174 C205 170 208 172 207 176 C204 176 201 175 200 174 Z"
            fill="#D9A441"
          />
          <text
            x="200"
            y="190"
            textAnchor="middle"
            fontSize="7.4"
            letterSpacing="0.7"
            fill="#183D2B"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="700"
          >
            {theme.botanicalTitle}
          </text>
          <line x1="176" y1="196" x2="224" y2="196" stroke="#D9A441" strokeWidth="0.7" />
          <text
            x="200"
            y="206"
            textAnchor="middle"
            fontSize="4.1"
            letterSpacing="0.8"
            fill="#5C4938"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="500"
          >
            {theme.subtext}
          </text>
        </g>

        {/* Ingredient-specific foreground botanicals */}
        {type === 'mustard' && (
          <g>
            {/* Ceramic dish with mustard seeds */}
            <path d="M262 232 C264 246 312 246 314 232 Z" fill="#E6DEC8" stroke="#795438" strokeOpacity="0.3" />
            <ellipse cx="288" cy="232" rx="26" ry="5" fill="#C9BA9B" />
            <circle cx="278" cy="231" r="2.2" fill={theme.seedColorA} />
            <circle cx="284" cy="230" r="2.1" fill={theme.seedColorB} />
            <circle cx="290" cy="231.5" r="2.3" fill={theme.seedColorA} />
            <circle cx="296" cy="230.5" r="2" fill={theme.seedColorB} />
            <circle cx="287" cy="228.5" r="2" fill={theme.seedColorA} />
            {/* Scattered seeds */}
            <circle cx="112" cy="240" r="2.3" fill={theme.seedColorA} />
            <circle cx="122" cy="243" r="2" fill={theme.seedColorB} />
            <circle cx="131" cy="239" r="2.1" fill={theme.seedColorA} />
            <circle cx="255" cy="242" r="2" fill={theme.seedColorB} />
          </g>
        )}

        {type === 'groundnut' && (
          <g>
            {/* Peanut pod left */}
            <path
              d="M92 232 C88 225 99 221 106 225 C112 228 116 222 124 224 C132 226 131 236 122 238 C115 239 111 235 106 238 C99 240 94 238 92 232 Z"
              fill={theme.seedColorA}
              stroke="#795438"
              strokeWidth="0.9"
            />
            {/* Shelled kernels */}
            <ellipse cx="135" cy="241" rx="7" ry="4.5" transform="rotate(-12 135 241)" fill={theme.seedColorB} />
            <ellipse cx="272" cy="239" rx="7.5" ry="4.8" transform="rotate(14 272 239)" fill={theme.seedColorB} />
            <ellipse cx="288" cy="242" rx="6.5" ry="4.2" transform="rotate(-8 288 242)" fill="#B58052" />
          </g>
        )}

        {type === 'sesame' && (
          <g>
            {/* Wooden spoon */}
            <path d="M262 235 Q292 234 328 220 L331 224 Q295 239 266 241 Z" fill="#795438" />
            <ellipse cx="268" cy="236" rx="14" ry="5.5" fill="#8C6242" />
            {/* Black and white sesame seeds */}
            <ellipse cx="264" cy="235" rx="2.2" ry="1.2" fill={theme.seedColorA} />
            <ellipse cx="271" cy="234.5" rx="2.2" ry="1.2" fill={theme.seedColorB} />
            <ellipse cx="267" cy="237" rx="2.2" ry="1.2" fill={theme.seedColorB} />
            <ellipse cx="122" cy="241" rx="2.4" ry="1.2" fill={theme.seedColorB} />
            <ellipse cx="132" cy="239" rx="2.2" ry="1.1" fill={theme.seedColorA} />
            <ellipse cx="139" cy="242" rx="2.3" ry="1.2" fill={theme.seedColorB} />
          </g>
        )}

        {type === 'coconut' && (
          <g>
            {/* Fresh cracked coconut half */}
            <path d="M254 226 C256 249 306 249 310 226 Z" fill={theme.seedColorA} />
            <ellipse cx="282" cy="226" rx="28" ry="8" fill="#FAF8F2" stroke="#6E4C34" strokeWidth="2.5" />
            <ellipse cx="282" cy="226" rx="19" ry="5" fill="#E6E2D6" />
            {/* Palm leaf accent */}
            <path d="M84 242 Q112 222 138 232 Q112 238 84 242 Z" fill="#183D2B" fillOpacity="0.65" />
          </g>
        )}

        {type === 'sunflower' && (
          <g>
            {/* Golden petals */}
            <path d="M98 239 Q114 228 128 236 Q113 245 98 239 Z" fill={theme.seedColorB} />
            <path d="M266 238 Q284 227 298 235 Q282 244 266 238 Z" fill={theme.seedColorB} />
            {/* Striped sunflower seeds */}
            <ellipse cx="134" cy="241" rx="5" ry="2.2" transform="rotate(-15 134 241)" fill={theme.seedColorA} />
            <ellipse cx="144" cy="243" rx="4.8" ry="2.1" transform="rotate(10 144 243)" fill={theme.seedColorA} />
            <ellipse cx="258" cy="241" rx="5" ry="2.2" transform="rotate(18 258 241)" fill={theme.seedColorA} />
          </g>
        )}
      </svg>
    </div>
  );
};

export const HeroOilComposition: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[420px] lg:min-h-[540px] flex items-center justify-center select-none">
      {/* Subtle rotating botanical halo */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#D9A441]/25 pointer-events-none"
      />

      {/* Floating botanical accents (compositor transform/opacity only) */}
      <motion.svg
        viewBox="0 0 60 60"
        className="absolute top-8 left-8 w-10 h-10 text-[#D9A441]/60 pointer-events-none"
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M30 8 C42 18 46 36 30 52 C14 36 18 18 30 8 Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <line x1="30" y1="14" x2="30" y2="50" stroke="currentColor" strokeWidth="1" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 60 60"
        className="absolute bottom-14 right-6 w-12 h-12 text-[#F8F3E8]/40 pointer-events-none"
        animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M12 46 C18 24 34 12 50 14 C46 32 32 46 12 46 Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </motion.svg>

      {/* Main Editorial Hero Canvas */}
      <svg
        viewBox="0 0 560 480"
        className="w-full max-w-[560px] h-auto drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="44%" r="50%">
            <stop offset="0%" stopColor="#D9A441" stopOpacity="0.26" />
            <stop offset="65%" stopColor="#183D2B" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#183D2B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heroGoldPour" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8E08E" />
            <stop offset="50%" stopColor="#D9A441" />
            <stop offset="100%" stopColor="#9C6A1B" />
          </linearGradient>
          <linearGradient id="heroBottleLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2CE68" />
            <stop offset="65%" stopColor="#D59A2B" />
            <stop offset="100%" stopColor="#946017" />
          </linearGradient>
          <linearGradient id="heroBottleRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF8F1" />
            <stop offset="100%" stopColor="#DDD7C3" />
          </linearGradient>
          <linearGradient id="brassBowl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6B957" />
            <stop offset="50%" stopColor="#B8842B" />
            <stop offset="100%" stopColor="#7C5418" />
          </linearGradient>
        </defs>

        <circle cx="280" cy="220" r="215" fill="url(#heroGlow)" />

        {/* Slate Stone Base */}
        <path
          d="M52 382 L508 382 L528 418 L32 418 Z"
          fill="#0F291C"
          stroke="#D9A441"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <rect x="44" y="378" width="472" height="5" fill="#27563E" />

        {/* Left Bottle (Groundnut / Sesame) */}
        <g transform="translate(95, 118)">
          <rect x="33" y="0" width="28" height="14" rx="2" fill="#795438" />
          <path
            d="M36 14 L58 14 L58 38 C58 46 82 54 84 72 L84 252 C84 258 79 262 73 262 L21 262 C15 262 10 258 10 252 L10 72 C12 54 36 46 36 38 Z"
            fill="url(#heroBottleLeft)"
            stroke="#F8F3E8"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <rect x="16" y="106" width="62" height="72" rx="1" fill="#F8F3E8" />
          <text x="47" y="128" textAnchor="middle" fontSize="6" letterSpacing="1.3" fill="#795438" fontWeight="600">
            SAGRAHLAY
          </text>
          <text x="47" y="148" textAnchor="middle" fontSize="9.5" fill="#183D2B" fontFamily="Cormorant Garamond, serif" fontWeight="700">
            SESAME
          </text>
          <text x="47" y="161" textAnchor="middle" fontSize="5" letterSpacing="1" fill="#5A4B3D">
            COLD PRESSED
          </text>
          <rect x="18" y="76" width="5" height="165" rx="2.5" fill="#FFFFFF" fillOpacity="0.28" />
        </g>

        {/* Right Bottle (Virgin Coconut) */}
        <g transform="translate(358, 134)">
          <rect x="30" y="0" width="30" height="14" rx="2" fill="#8C6643" />
          <path
            d="M33 14 L57 14 L57 35 C57 43 82 52 84 68 L84 236 C84 242 79 246 73 246 L17 246 C11 246 6 242 6 236 L6 68 C8 52 33 43 33 35 Z"
            fill="url(#heroBottleRight)"
            fillOpacity="0.92"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <rect x="13" y="96" width="64" height="70" rx="1" fill="#F8F3E8" stroke="#D9A441" strokeOpacity="0.4" />
          <text x="45" y="118" textAnchor="middle" fontSize="6" letterSpacing="1.3" fill="#795438" fontWeight="600">
            SAGRAHLAY
          </text>
          <text x="45" y="138" textAnchor="middle" fontSize="9.5" fill="#183D2B" fontFamily="Cormorant Garamond, serif" fontWeight="700">
            COCONUT
          </text>
          <text x="45" y="151" textAnchor="middle" fontSize="5" letterSpacing="1" fill="#5A4B3D">
            VIRGIN RAW
          </text>
          <rect x="14" y="72" width="5" height="150" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Center Hero Bottle (Mustard Gold) */}
        <g transform="translate(215, 62)">
          <rect x="46" y="0" width="38" height="18" rx="3" fill="#6E492D" />
          <path
            d="M49 18 L81 18 L81 48 C81 58 114 68 116 92 L116 308 C116 315 110 320 103 320 L27 320 C20 320 14 315 14 308 L14 92 C16 68 49 58 49 48 Z"
            fill="url(#heroGoldPour)"
            stroke="#F8F3E8"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          {/* Twine */}
          <path d="M49 34 Q65 39 81 34 M49 39 Q65 44 81 39" stroke="#CBB68E" strokeWidth="2" fill="none" />
          {/* Label */}
          <rect x="22" y="128" width="86" height="96" rx="1.5" fill="#F8F3E8" />
          <rect x="27" y="133" width="76" height="86" fill="none" stroke="#183D2B" strokeOpacity="0.25" strokeWidth="0.8" />
          <text x="65" y="152" textAnchor="middle" fontSize="6.5" letterSpacing="1.8" fill="#795438" fontWeight="600">
            SAGRAHLAY
          </text>
          <path d="M65 159 C68 164 68 170 65 174 C62 170 62 164 65 159 Z" fill="#183D2B" />
          <text x="65" y="191" textAnchor="middle" fontSize="11" fill="#183D2B" fontFamily="Cormorant Garamond, serif" fontWeight="700">
            KACHI GHANI
          </text>
          <text x="65" y="205" textAnchor="middle" fontSize="7" letterSpacing="1.2" fill="#795438" fontWeight="600">
            MUSTARD OIL
          </text>
          <rect x="24" y="96" width="7" height="196" rx="3.5" fill="#FFFFFF" fillOpacity="0.32" />
        </g>

        {/* Animated Flowing Golden Oil Stream into Brass Tasting Bowl */}
        <motion.path
          d="M279 278 C279 310 279 338 279 362"
          stroke="url(#heroGoldPour)"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ opacity: 0.7 }}
          animate={{ opacity: [0.65, 1, 0.65], scaleY: [0.97, 1.03, 0.97] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Hammered Brass Bowl */}
        <path d="M228 360 C232 388 326 388 330 360 Z" fill="url(#brassBowl)" />
        <ellipse cx="279" cy="360" rx="51" ry="8" fill="#F2CE68" stroke="#7C5418" strokeWidth="1" />
        <motion.ellipse
          cx="279"
          cy="360"
          rx="20"
          ry="3.5"
          fill="#FFF4C2"
          fillOpacity="0.55"
          animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.6, 0.25, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Fresh Seeds & Botanicals on Slate */}
        <g>
          {/* Mustard & Sesame seeds */}
          <circle cx="176" cy="388" r="2.6" fill="#E4AE3A" />
          <circle cx="185" cy="392" r="2.2" fill="#4B3621" />
          <circle cx="193" cy="387" r="2.4" fill="#E4AE3A" />
          <circle cx="203" cy="394" r="2.2" fill="#E4AE3A" />
          <circle cx="352" cy="390" r="2.6" fill="#F5EFE1" />
          <circle cx="362" cy="388" r="2.4" fill="#2A231E" />
          <circle cx="370" cy="394" r="2.5" fill="#F5EFE1" />
          {/* Botanical olive/mustard sprig */}
          <path d="M72 384 Q108 370 144 388" stroke="#6E8F6B" strokeWidth="1.5" fill="none" />
          <ellipse cx="96" cy="376" rx="10" ry="4" transform="rotate(-22 96 376)" fill="#4D7759" />
          <ellipse cx="118" cy="378" rx="10" ry="4" transform="rotate(14 118 378)" fill="#3B6247" />
        </g>
      </svg>
    </div>
  );
};

export const StoryKolhuVisual: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[380px] bg-[#183D2B] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
      <svg
        viewBox="0 0 460 440"
        className="w-full max-w-[420px] h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="kolhuWood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9A6C49" />
            <stop offset="100%" stopColor="#5C3B24" />
          </linearGradient>
          <linearGradient id="storyOil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F3D372" />
            <stop offset="100%" stopColor="#C98A24" />
          </linearGradient>
        </defs>

        {/* Botanical arch frame */}
        <path
          d="M40 400 L40 190 C40 90 125 25 230 25 C335 25 420 90 420 190 L420 400 Z"
          fill="#0F291C"
          stroke="#D9A441"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <path
          d="M54 388 L54 192 C54 102 132 40 230 40 C328 40 406 102 406 192 L406 388 Z"
          fill="none"
          stroke="#F8F3E8"
          strokeOpacity="0.12"
          strokeWidth="0.8"
        />

        {/* Sun / Harvest Disc */}
        <circle cx="230" cy="148" r="56" fill="#D9A441" fillOpacity="0.14" />
        <circle cx="230" cy="148" r="36" fill="#D9A441" fillOpacity="0.22" />

        {/* Traditional Wooden Kolhu Mortar & Pestle Silhouette */}
        <path
          d="M172 222 L288 222 L272 342 C270 356 254 364 230 364 C206 364 190 356 188 342 Z"
          fill="url(#kolhuWood)"
          stroke="#D9A441"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        {/* Carved bands */}
        <line x1="178" y1="258" x2="282" y2="258" stroke="#3B2313" strokeWidth="2.5" />
        <line x1="184" y1="306" x2="276" y2="306" stroke="#3B2313" strokeWidth="2.5" />

        {/* Wooden Pestle Shaft */}
        <path
          d="M222 102 L242 102 L236 222 L218 222 Z"
          transform="rotate(-14 230 200)"
          fill="#A97953"
        />

        {/* Flowing Golden Oil Spout & Vessel */}
        <path
          d="M276 286 L316 286 L316 294 L276 294 Z"
          fill="#795438"
        />
        <motion.path
          d="M312 294 C312 316 312 334 312 346"
          stroke="url(#storyOil)"
          strokeWidth="4"
          strokeLinecap="round"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Clay / Brass Collection Pot */}
        <path
          d="M288 346 C284 374 340 374 336 346 Z"
          fill="#D9A441"
          fillOpacity="0.88"
        />
        <ellipse cx="312" cy="346" rx="24" ry="5" fill="#F8E29B" />

        {/* Botanical stems */}
        <g stroke="#D9A441" strokeOpacity="0.45" strokeWidth="1.2" fill="none">
          <path d="M112 364 C112 290 124 235 154 196" />
          <ellipse cx="122" cy="280" rx="14" ry="5" transform="rotate(-35 122 280)" fill="#D9A441" fillOpacity="0.16" />
          <ellipse cx="136" cy="242" rx="12" ry="4.5" transform="rotate(-25 136 242)" fill="#D9A441" fillOpacity="0.16" />
          <path d="M356 364 C356 300 344 252 318 214" />
          <ellipse cx="344" cy="290" rx="13" ry="5" transform="rotate(35 344 290)" fill="#D9A441" fillOpacity="0.16" />
        </g>

        <text
          x="230"
          y="418"
          textAnchor="middle"
          fontSize="10"
          letterSpacing="3"
          fill="#F8F3E8"
          fillOpacity="0.7"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          PRESSED BELOW 38°C · ZERO SOLVENTS
        </text>
      </svg>
    </div>
  );
};
