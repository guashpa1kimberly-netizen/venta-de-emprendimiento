import React from 'react';
import { KikiLogo } from './KikiLogo';
import { FloatingDecorations } from './FloatingDecorations';
import { Crown, ArrowRight, User, ChevronLeft } from 'lucide-react';
import { UserRole } from '../types/store';

interface Screen2UserSelectProps {
  onSelectRole: (role: UserRole) => void;
  onBack: () => void;
}

export const Screen2UserSelect: React.FC<Screen2UserSelectProps> = ({
  onSelectRole,
  onBack,
}) => {
  return (
    <div className="relative min-h-[640px] h-full w-full flex flex-col justify-between items-center px-6 py-8 bg-white overflow-hidden text-slate-800">
      <FloatingDecorations />

      {/* Top Header with small Kiki logo and subtle back button */}
      <div className="relative z-10 w-full flex items-center justify-between pb-2 border-b border-sky-100/60">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full text-slate-400 hover:text-sky-600 hover:bg-sky-50 transition-colors flex items-center gap-1 text-sm font-medium"
          title="Volver al inicio"
        >
          <ChevronLeft className="w-5 h-5 text-sky-500" />
          <span className="text-xs text-slate-500">Inicio</span>
        </button>

        {/* Small Kiki Logo centered/prominent */}
        <KikiLogo size="sm" />

        <div className="w-9"></div> {/* Balancer */}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-sm my-auto py-6">
        {/* Title & Subtitle */}
        <div className="text-center mb-8">
          <div className="inline-block mb-1">
            <span className="text-sky-400 text-sm">✦</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            ¡Bienvenido a Kiki!
          </h2>
          <p className="text-slate-500 text-sm mt-1.5 font-medium">
            Selecciona cómo deseas ingresar
          </p>
        </div>

        {/* The Two Cards */}
        <div className="flex flex-col gap-4">
          {/* Card 1: ADMINISTRADOR */}
          <button
            onClick={() => onSelectRole('admin')}
            className="group w-full p-5 rounded-2xl bg-white border-2 border-sky-300 hover:border-sky-400 hover:bg-sky-50/40 shadow-sm hover:shadow-md hover:shadow-sky-100 transition-all duration-200 flex items-center justify-between text-left cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              {/* Blue Crown Icon */}
              <div className="w-14 h-14 rounded-2xl bg-sky-100/70 border border-sky-200 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Crown className="w-7 h-7 text-sky-500 stroke-[2.2]" />
              </div>

              <div>
                <span className="block text-base font-bold text-slate-800 tracking-wide group-hover:text-sky-600 transition-colors">
                  ADMINISTRADOR
                </span>
                <span className="block text-xs text-slate-500 font-medium mt-0.5">
                  Gestionar la tienda
                </span>
              </div>
            </div>

            {/* Blue Arrow pointing right */}
            <div className="w-9 h-9 rounded-full bg-sky-50 group-hover:bg-sky-500 text-sky-500 group-hover:text-white flex items-center justify-center transition-all duration-200 flex-shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Card 2: INVITADO */}
          <button
            onClick={() => onSelectRole('guest')}
            className="group w-full p-5 rounded-2xl bg-white border-2 border-sky-300 hover:border-sky-400 hover:bg-sky-50/40 shadow-sm hover:shadow-md hover:shadow-sky-100 transition-all duration-200 flex items-center justify-between text-left cursor-pointer active:scale-[0.98]"
          >
            <div className="flex items-center gap-4">
              {/* User or Cute Blue Cat Icon */}
              <div className="w-14 h-14 rounded-2xl bg-sky-100/70 border border-sky-200 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <div className="relative">
                  <User className="w-7 h-7 text-sky-500 stroke-[2.2]" />
                  <span className="absolute -top-1 -right-1 text-sky-400 text-[10px]">✨</span>
                </div>
              </div>

              <div>
                <span className="block text-base font-bold text-slate-800 tracking-wide group-hover:text-sky-600 transition-colors">
                  INVITADO
                </span>
                <span className="block text-xs text-slate-500 font-medium mt-0.5">
                  Explorar la tienda
                </span>
              </div>
            </div>

            {/* Blue Arrow pointing right */}
            <div className="w-9 h-9 rounded-full bg-sky-50 group-hover:bg-sky-500 text-sky-500 group-hover:text-white flex items-center justify-center transition-all duration-200 flex-shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Footer Note with cute details */}
      <div className="relative z-10 w-full max-w-sm pt-4 text-center">
        <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
          <span>✨</span>
          <span>Experiencia de compra segura y divertida</span>
          <span>✨</span>
        </p>
      </div>
    </div>
  );
};
