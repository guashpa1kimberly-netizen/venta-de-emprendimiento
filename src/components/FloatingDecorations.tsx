import React from 'react';

export const FloatingDecorations: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Subtle ice blue ambient radial orbs */}
      <div className="absolute top-10 left-6 w-36 h-36 bg-sky-100/40 rounded-full blur-2xl"></div>
      <div className="absolute top-1/3 right-4 w-44 h-44 bg-sky-50/60 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-8 w-40 h-40 bg-sky-100/35 rounded-full blur-2xl"></div>
      <div className="absolute bottom-6 right-8 w-32 h-32 bg-sky-200/25 rounded-full blur-2xl"></div>

      {/* Discreet pastel stars and sparkles */}
      <span className="absolute top-12 left-10 text-sky-300 text-xs opacity-75">✦</span>
      <span className="absolute top-24 right-12 text-sky-400 text-sm opacity-60">✨</span>
      <span className="absolute top-44 left-6 text-sky-200 text-lg opacity-70">★</span>
      <span className="absolute top-1/2 right-6 text-sky-300 text-xs opacity-65">✦</span>
      <span className="absolute top-2/3 left-12 text-sky-400 text-sm opacity-60">✨</span>
      <span className="absolute bottom-28 right-14 text-sky-300 text-base opacity-70">★</span>
      <span className="absolute bottom-16 left-8 text-sky-300 text-xs opacity-75">✦</span>

      {/* Discreet pastel hearts */}
      <span className="absolute top-28 left-1/4 text-rose-300 text-xs opacity-50">♡</span>
      <span className="absolute top-64 right-10 text-sky-300 text-xs opacity-60">🩵</span>
      <span className="absolute bottom-40 right-1/4 text-pink-300 text-xs opacity-45">♡</span>
      <span className="absolute bottom-20 left-16 text-sky-300 text-xs opacity-60">🩵</span>
    </div>
  );
};
