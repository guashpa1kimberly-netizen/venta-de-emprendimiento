import React from 'react';
import { KikiLogo } from './KikiLogo';
import { FloatingDecorations } from './FloatingDecorations';

interface Screen1WelcomeProps {
  onEnter: () => void;
}

export const Screen1Welcome: React.FC<Screen1WelcomeProps> = ({ onEnter }) => {
  return (
    <div className="relative min-h-[640px] h-full w-full flex flex-col justify-between items-center px-6 py-8 bg-white overflow-hidden text-slate-800">
      <FloatingDecorations />

      {/* Top subtle spacing & tiny decor */}
      <div className="relative z-10 w-full flex justify-center pt-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-100/80 text-sky-700 text-xs font-medium tracking-wide">
          <span className="text-sky-400">✨</span>
          <span>Boutique Exclusiva</span>
          <span className="text-sky-400">✨</span>
        </div>
      </div>

      {/* Main Center Area: Large Kiki Logo with All requested elements & Handwritten Slogan */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto w-full max-w-sm">
        <KikiLogo size="lg" showSlogan={true} />
      </div>

      {/* Bottom Area: Large rounded sky-blue button: “ENTRAR →” */}
      <div className="relative z-10 w-full max-w-sm pb-4 pt-6">
        <button
          onClick={onEnter}
          className="w-full py-4 px-6 rounded-full bg-sky-400 hover:bg-sky-500 active:scale-[0.98] transition-all duration-200 text-white font-bold text-lg tracking-wider shadow-lg shadow-sky-300/40 flex items-center justify-center gap-3 cursor-pointer group"
        >
          <span>ENTRAR</span>
          <span className="transition-transform group-hover:translate-x-1.5 duration-200 font-sans text-xl">
            →
          </span>
        </button>
      </div>
    </div>
  );
};
