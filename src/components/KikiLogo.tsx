import React from 'react';

interface KikiLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSlogan?: boolean;
  className?: string;
}

export const KikiLogo: React.FC<KikiLogoProps> = ({
  size = 'md',
  showSlogan = false,
  className = '',
}) => {
  if (size === 'sm') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {/* Compact Emblem */}
        <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
          {/* Sky blue ring */}
          <div className="absolute inset-0 rounded-full border-2 border-sky-400 bg-sky-50/50 shadow-sm shadow-sky-200/50"></div>
          {/* Tiny Sparkle */}
          <span className="absolute -top-1 -right-1 text-sky-400 text-xs">✨</span>
          {/* Mini Cat Head & Crown SVG */}
          <svg viewBox="0 0 100 100" className="w-8 h-8 relative z-10" fill="none">
            {/* Crown */}
            <path
              d="M32 30 L40 18 L50 26 L60 18 L68 30 Z"
              fill="#FBBF24"
              stroke="#D97706"
              strokeWidth="2"
            />
            <circle cx="40" cy="18" r="2" fill="#38BDF8" />
            <circle cx="50" cy="26" r="2" fill="#F43F5E" />
            <circle cx="60" cy="18" r="2" fill="#38BDF8" />
            
            {/* Cat Ears */}
            <polygon points="25,50 35,26 48,46" fill="#18181B" />
            <polygon points="75,50 65,26 52,46" fill="#18181B" />
            <polygon points="28,47 36,32 44,45" fill="#F472B6" />
            <polygon points="72,47 64,32 56,45" fill="#F472B6" />

            {/* Cat Head */}
            <circle cx="50" cy="58" r="28" fill="#18181B" />
            
            {/* Eyes */}
            <ellipse cx="40" cy="54" rx="3.5" ry="5" fill="#38BDF8" />
            <ellipse cx="60" cy="54" rx="3.5" ry="5" fill="#38BDF8" />
            <circle cx="41" cy="52" r="1.5" fill="#FFFFFF" />
            <circle cx="61" cy="52" r="1.5" fill="#FFFFFF" />
            
            {/* Nose & Mouth */}
            <polygon points="50,60 48,63 52,63" fill="#F472B6" />
            <path d="M46 64 Q50 67 54 64" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Whiskers */}
            <line x1="28" y1="58" x2="38" y2="59" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="28" y1="63" x2="38" y2="62" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="72" y1="58" x2="62" y2="59" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="72" y1="63" x2="62" y2="62" stroke="#E2E8F0" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Wordmark */}
        <span className="font-script text-2xl font-bold tracking-tight text-slate-800 leading-none">
          Kiki
        </span>
      </div>
    );
  }

  if (size === 'md') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="relative w-24 h-24 flex items-center justify-center">
          {/* Sky blue ring */}
          <div className="absolute inset-0 rounded-full border-3 border-sky-400 bg-sky-50/60 shadow-md shadow-sky-100"></div>
          {/* Subtle ring orbit dots */}
          <div className="absolute -inset-1 rounded-full border border-dashed border-sky-300/60 animate-spin-slow"></div>

          {/* Sparkles and heart */}
          <span className="absolute -top-1 -right-1 text-sky-400 text-sm">✨</span>
          <span className="absolute bottom-1 -left-1 text-rose-300 text-xs">💖</span>

          {/* Vector Emblem */}
          <svg viewBox="0 0 160 160" className="w-20 h-20 relative z-10" fill="none">
            {/* Corona dorada */}
            <path
              d="M62 44 L70 26 L80 36 L90 26 L98 44 Z"
              fill="#FBBF24"
              stroke="#D97706"
              strokeWidth="2.5"
            />
            <circle cx="70" cy="26" r="3" fill="#38BDF8" />
            <circle cx="80" cy="36" r="3" fill="#F43F5E" />
            <circle cx="90" cy="26" r="3" fill="#38BDF8" />

            {/* Orejas de gato */}
            <polygon points="45,66 54,34 70,60" fill="#18181B" />
            <polygon points="115,66 106,34 90,60" fill="#18181B" />
            <polygon points="50,62 56,42 66,58" fill="#F472B6" />
            <polygon points="110,62 104,42 94,58" fill="#F472B6" />

            {/* Cabeza del gato */}
            <circle cx="80" cy="76" r="34" fill="#18181B" />

            {/* Ojos celestes */}
            <ellipse cx="68" cy="72" rx="4.5" ry="6.5" fill="#38BDF8" />
            <ellipse cx="92" cy="72" rx="4.5" ry="6.5" fill="#38BDF8" />
            <circle cx="70" cy="70" r="2" fill="#FFFFFF" />
            <circle cx="94" cy="70" r="2" fill="#FFFFFF" />

            {/* Nariz y boca */}
            <polygon points="80,78 77,82 83,82" fill="#F472B6" />
            <path d="M75 84 Q80 88 85 84" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Bigotes */}
            <line x1="50" y1="76" x2="63" y2="78" stroke="#F1F5F9" strokeWidth="1.5" />
            <line x1="49" y1="82" x2="63" y2="81" stroke="#F1F5F9" strokeWidth="1.5" />
            <line x1="110" y1="76" x2="97" y2="78" stroke="#F1F5F9" strokeWidth="1.5" />
            <line x1="111" y1="82" x2="97" y2="81" stroke="#F1F5F9" strokeWidth="1.5" />

            {/* Patitas apoyadas */}
            <ellipse cx="66" cy="106" rx="9" ry="7" fill="#27272A" stroke="#18181B" strokeWidth="1.5" />
            <ellipse cx="94" cy="106" rx="9" ry="7" fill="#27272A" stroke="#18181B" strokeWidth="1.5" />
          </svg>
        </div>

        <span className="font-script text-3xl font-bold tracking-tight text-slate-800 mt-2">
          Kiki
        </span>
      </div>
    );
  }

  // Large Logo for Welcome Screen 1 (Full composition as requested: gato negro, corona, bolsa de compras, cajas, carrito, estrellas, corazones y aro azul)
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* Central Illustration Composition */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
        {/* Sky Blue Outer Glow */}
        <div className="absolute inset-4 rounded-full bg-sky-100/50 filter blur-xl"></div>

        {/* Outer Circular Ring (Aro Azul Original) */}
        <div className="absolute inset-2 rounded-full border-4 border-sky-400 shadow-lg shadow-sky-200/60 bg-gradient-to-b from-sky-50/70 via-white/80 to-sky-50/50"></div>

        {/* Decorative inner dashed orbit */}
        <div className="absolute inset-5 rounded-full border-2 border-dashed border-sky-300/70"></div>

        {/* Floating Pastel Accents around the ring */}
        {/* Corazones */}
        <div className="absolute top-4 right-8 text-rose-400 text-lg animate-bounce select-none">💖</div>
        <div className="absolute bottom-10 left-5 text-sky-400 text-base select-none">🩵</div>
        <div className="absolute top-16 left-6 text-pink-300 text-sm select-none">✨</div>

        {/* Estrellas */}
        <div className="absolute -top-1 left-24 text-amber-300 text-xl select-none">⭐</div>
        <div className="absolute top-8 right-16 text-sky-400 text-sm select-none">✦</div>
        <div className="absolute bottom-6 right-16 text-amber-400 text-base select-none">✨</div>

        {/* Detailed SVG composition with:
            - Gato negro
            - Corona dorada
            - Carrito de compras
            - Bolsa de compras
            - Cajas de regalo
            - Estrellas y corazones
        */}
        <svg viewBox="0 0 280 280" className="w-56 h-56 sm:w-64 sm:h-64 relative z-10" fill="none">
          <defs>
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#EAB308" />
            </linearGradient>
            <linearGradient id="giftGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
            <linearGradient id="giftGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBCFE8" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>

          {/* 1. SHOPPING CART (Carrito de compras al lado derecho inferior) */}
          <g transform="translate(160, 150)">
            {/* Basket mesh */}
            <path
              d="M10 20 L50 20 L44 48 L16 48 Z"
              fill="rgba(224, 242, 254, 0.7)"
              stroke="#0284C7"
              strokeWidth="2.5"
            />
            {/* Mesh lines */}
            <line x1="22" y1="20" x2="24" y2="48" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="36" y1="20" x2="34" y2="48" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="13" y1="34" x2="47" y2="34" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Handle & frame */}
            <path d="M50 20 L58 10 L64 12" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M16 48 L14 54 L44 54" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
            {/* Wheels */}
            <circle cx="20" cy="58" r="4.5" fill="#18181B" stroke="#0284C7" strokeWidth="1.5" />
            <circle cx="38" cy="58" r="4.5" fill="#18181B" stroke="#0284C7" strokeWidth="1.5" />
            <circle cx="20" cy="58" r="1.5" fill="#FFFFFF" />
            <circle cx="38" cy="58" r="1.5" fill="#FFFFFF" />
          </g>

          {/* 2. SHOPPING BAG (Bolsa de compras al lado izquierdo) */}
          <g transform="translate(48, 148)">
            {/* Handles */}
            <path
              d="M16 16 C16 4, 30 4, 30 16"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Bag Body */}
            <path
              d="M8 16 L38 16 L42 54 L4 54 Z"
              fill="url(#giftGrad1)"
              stroke="#0284C7"
              strokeWidth="2"
            />
            {/* Mini cute heart on bag */}
            <path
              d="M23 30 C23 27 20 25 18 27 C15 29 18 34 23 38 C28 34 31 29 28 27 C26 25 23 27 23 30 Z"
              fill="#F43F5E"
            />
          </g>

          {/* 3. GIFT BOXES (Cajas de regalo al centro-izq y base) */}
          <g transform="translate(78, 166)">
            {/* Box 1 (Pink) */}
            <rect x="0" y="8" width="28" height="22" rx="3" fill="url(#giftGrad2)" stroke="#DB2777" strokeWidth="1.5" />
            {/* Ribbon */}
            <rect x="12" y="8" width="4" height="22" fill="#FDE047" />
            <path d="M14 8 C10 2, 7 5, 14 7 C21 5, 18 2, 14 8" fill="#FDE047" />
          </g>

          {/* 4. BLACK CAT (Gato Negro Central) */}
          <g transform="translate(85, 52)">
            {/* Tail swaying cutely to right */}
            <path
              d="M80 85 C95 85, 105 70, 100 55 C97 48, 90 52, 92 58 C94 65, 88 74, 76 76"
              fill="#18181B"
            />

            {/* Corona Real Dorada encima de la cabeza */}
            <g transform="translate(25, -6)">
              <path
                d="M5 24 L17 4 L30 15 L43 4 L55 24 Z"
                fill="url(#goldGrad)"
                stroke="#B45309"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Crown Jewels */}
              <circle cx="17" cy="4" r="3.5" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
              <circle cx="30" cy="15" r="3.5" fill="#F43F5E" stroke="#BE123C" strokeWidth="1" />
              <circle cx="43" cy="4" r="3.5" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
              {/* Base decorative band */}
              <rect x="5" y="22" width="50" height="4" rx="2" fill="#F59E0B" />
              <circle cx="16" cy="24" r="1.5" fill="#FFFFFF" />
              <circle cx="30" cy="24" r="1.5" fill="#FFFFFF" />
              <circle cx="44" cy="24" r="1.5" fill="#FFFFFF" />
            </g>

            {/* Cat Ears */}
            <polygon points="12,50 24,14 42,42" fill="#18181B" />
            <polygon points="98,50 86,14 68,42" fill="#18181B" />
            {/* Inner Ears (Pink) */}
            <polygon points="17,46 25,23 37,40" fill="#F472B6" />
            <polygon points="93,46 85,23 73,40" fill="#F472B6" />

            {/* Cat Body */}
            <ellipse cx="55" cy="95" rx="35" ry="30" fill="#18181B" />

            {/* Cat Head */}
            <circle cx="55" cy="58" r="42" fill="#18181B" />

            {/* Shiny Big Sky Blue Eyes */}
            <ellipse cx="40" cy="54" rx="6" ry="8" fill="#38BDF8" />
            <ellipse cx="70" cy="54" rx="6" ry="8" fill="#38BDF8" />
            {/* Pupils & Eye Highlights */}
            <circle cx="39" cy="52" r="2.8" fill="#FFFFFF" />
            <circle cx="42" cy="57" r="1.2" fill="#FFFFFF" />
            <circle cx="69" cy="52" r="2.8" fill="#FFFFFF" />
            <circle cx="72" cy="57" r="1.2" fill="#FFFFFF" />

            {/* Nose & Mouth */}
            <polygon points="55,62 51,66 59,66" fill="#F472B6" />
            <path
              d="M48 68 Q55 73 62 68"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Whiskers */}
            <line x1="16" y1="58" x2="32" y2="60" stroke="#F1F5F9" strokeWidth="2" strokeLinecap="round" />
            <line x1="15" y1="65" x2="32" y2="64" stroke="#F1F5F9" strokeWidth="2" strokeLinecap="round" />
            <line x1="94" y1="58" x2="78" y2="60" stroke="#F1F5F9" strokeWidth="2" strokeLinecap="round" />
            <line x1="95" y1="65" x2="78" y2="64" stroke="#F1F5F9" strokeWidth="2" strokeLinecap="round" />

            {/* Paws */}
            <ellipse cx="38" cy="98" rx="11" ry="8" fill="#27272A" stroke="#18181B" strokeWidth="2" />
            <ellipse cx="72" cy="98" rx="11" ry="8" fill="#27272A" stroke="#18181B" strokeWidth="2" />
          </g>

          {/* Stars & Sparkles decorative */}
          <g transform="translate(30, 80)">
            <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="#FBBF24" />
          </g>
          <g transform="translate(230, 95)">
            <path d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z" fill="#38BDF8" />
          </g>
        </svg>
      </div>

      {/* Brand Name "Kiki" in handwritten script style */}
      <h1 className="font-script text-6xl sm:text-7xl font-bold tracking-tight text-slate-800 mt-3 drop-shadow-sm">
        Kiki
      </h1>

      {/* Slogan as specified:
          “Cosas cools,
          para gente única”
          Mantener el estilo manuscrito del logo.
      */}
      {showSlogan && (
        <div className="mt-2 text-center">
          <p className="font-script text-2xl sm:text-3xl text-sky-600 font-semibold leading-snug">
            Cosas cools,
          </p>
          <p className="font-script text-2xl sm:text-3xl text-slate-700 font-semibold leading-snug">
            para gente única
          </p>
        </div>
      )}
    </div>
  );
};
