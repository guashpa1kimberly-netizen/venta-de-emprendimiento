import React, { useState } from 'react';
import { KikiLogo } from './KikiLogo';
import { FloatingDecorations } from './FloatingDecorations';
import { User, Lock, Eye, EyeOff, ChevronLeft, CheckCircle2, XCircle } from 'lucide-react';

interface Screen3LoginProps {
  onSuccess: () => void;
  onBack: () => void;
}

export const Screen3Login: React.FC<Screen3LoginProps> = ({ onSuccess, onBack }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('1234');
  const [showPassword, setShowPassword] = useState(false);
  const [validationState, setValidationState] = useState<'idle' | 'success' | 'error'>('idle');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleValidate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);

    // Subtle realistic verification feel (300ms)
    setTimeout(() => {
      setIsVerifying(false);
      // Valid credentials: username is 'admin' or 'kiki' and password is '1234' or 'kiki123'
      const cleanUser = username.trim().toLowerCase();
      const cleanPass = password.trim();

      if (
        (cleanUser === 'admin' && (cleanPass === '1234' || cleanPass === 'admin')) ||
        (cleanUser === 'kiki' && (cleanPass === 'kiki' || cleanPass === '1234'))
      ) {
        setValidationState('success');
      } else {
        setValidationState('error');
      }
    }, 300);
  };

  const handleQuickFill = (valid: boolean) => {
    if (valid) {
      setUsername('admin');
      setPassword('1234');
      setValidationState('idle');
    } else {
      setUsername('usuario_prueba');
      setPassword('erroneo');
      setValidationState('idle');
    }
  };

  return (
    <div className="relative min-h-[640px] h-full w-full flex flex-col justify-between items-center px-6 py-8 bg-white overflow-hidden text-slate-800">
      <FloatingDecorations />

      {/* Top Header: back button and small Kiki logo */}
      <div className="relative z-10 w-full flex items-center justify-between pb-2 border-b border-sky-100/60">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-full text-slate-400 hover:text-sky-600 hover:bg-sky-50 transition-colors flex items-center gap-1 text-sm font-medium cursor-pointer"
          title="Regresar a selección"
        >
          <ChevronLeft className="w-5 h-5 text-sky-500" />
          <span className="text-xs text-slate-500">Volver</span>
        </button>

        {/* Small Kiki Logo */}
        <KikiLogo size="sm" />

        <div className="w-9"></div> {/* Balancer */}
      </div>

      {/* Main Form Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-sm my-auto py-4">
        {/* Title & Subtitle */}
        <div className="text-center mb-6">
          <div className="inline-block mb-1">
            <span className="text-sky-400 text-sm">✦</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Iniciar sesión
          </h2>
          <p className="text-slate-500 text-sm mt-1.5 font-medium">
            Ingresa tus datos para continuar
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleValidate} className="space-y-4">
          {/* Field 1: Usuario */}
          <div>
            <div className="relative flex items-center">
              <div className="absolute left-4 pointer-events-none text-sky-400">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (validationState !== 'idle') setValidationState('idle');
                }}
                placeholder="Usuario"
                required
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border-2 border-sky-200 focus:border-sky-400 focus:bg-sky-50/20 text-slate-800 placeholder-slate-400 font-medium text-sm outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Field 2: Contraseña */}
          <div>
            <div className="relative flex items-center">
              <div className="absolute left-4 pointer-events-none text-sky-400">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (validationState !== 'idle') setValidationState('idle');
                }}
                placeholder="Contraseña"
                required
                className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white border-2 border-sky-200 focus:border-sky-400 focus:bg-sky-50/20 text-slate-800 placeholder-slate-400 font-medium text-sm outline-none transition-all shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-slate-400 hover:text-sky-600 transition-colors cursor-pointer"
                title={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick Demo Helper */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 px-1">
            <span>Acceso demo: <b>admin</b> / <b>1234</b></span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickFill(true)}
                className="underline hover:text-sky-600 cursor-pointer"
              >
                Válido
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleQuickFill(false)}
                className="underline hover:text-rose-500 cursor-pointer"
              >
                Inválido
              </button>
            </div>
          </div>

          {/* Botón principal azul cielo: “CONFIRMAR DATOS” */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3.5 px-6 rounded-full bg-sky-400 hover:bg-sky-500 active:scale-[0.98] transition-all text-white font-bold text-base tracking-wider shadow-md shadow-sky-300/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              {isVerifying ? (
                <span>Validando...</span>
              ) : (
                <span>CONFIRMAR DATOS</span>
              )}
            </button>
          </div>
        </form>

        {/* Validation Result Area */}
        <div className="mt-4 min-h-[50px] flex flex-col items-center justify-center">
          {validationState === 'success' && (
            <div className="w-full p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold flex items-center justify-center gap-2 animate-fadeIn shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>✅ Datos correctos</span>
            </div>
          )}

          {validationState === 'error' && (
            <div className="w-full p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold flex items-center justify-center gap-2 animate-fadeIn shadow-xs">
              <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
              <span>❌ Los datos ingresados no son correctos</span>
            </div>
          )}
        </div>

        {/* When data is correct, show blue button: “CONTINUAR →” */}
        {validationState === 'success' && (
          <div className="mt-2 animate-fadeIn">
            <button
              onClick={onSuccess}
              className="w-full py-3.5 px-6 rounded-full bg-sky-500 hover:bg-sky-600 active:scale-[0.98] transition-all text-white font-bold text-base tracking-wider shadow-lg shadow-sky-300/50 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>CONTINUAR</span>
              <span className="font-sans text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Subtle Bottom Note */}
      <div className="relative z-10 w-full max-w-sm pt-4 text-center">
        <p className="text-xs text-slate-400">
          ¿Tienes problemas para acceder? Contacta a soporte Kiki
        </p>
      </div>
    </div>
  );
};
