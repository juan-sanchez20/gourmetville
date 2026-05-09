"use client";
import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, UtensilsCrossed, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  // Estado para mostrar/ocultar contraseña
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4 font-sans text-white">
      {/* Header con Logo */}
      <div className="flex flex-col items-center mb-8">
        <UtensilsCrossed className="w-12 h-12 text-[#c5a048] mb-2" />
        <h1 className="text-3xl font-bold text-[#c5a048] tracking-tight">GourmetVille</h1>
        <h2 className="text-2xl font-bold mt-6">Iniciar Sesión</h2>
        <p className="text-gray-400 mt-1 text-sm">Accede a tu cuenta</p>
      </div>
      
      {/* Card de Formulario */}
      <div className="bg-[#1e293b]/50 p-8 rounded-xl border border-gray-800 w-full max-w-md backdrop-blur-sm shadow-2xl">
        <form className="space-y-5">
          {/* Campo Correo */}
          <div>
            <label className="block text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Mail size={18} />
              </span>
              <input 
                type="email" 
                placeholder="tu@email.com" 
                className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors placeholder:text-gray-600" 
              />
            </div>
          </div>

          {/* Campo Contraseña con botón de visibilidad */}
          <div>
            <label className="block text-xs font-semibold mb-2 text-gray-300 uppercase tracking-wider">
              Contraseña
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Lock size={18} />
              </span>
              <input 
                type={showPass ? "text" : "password"} 
                placeholder="••••••••" 
                className="w-full pl-10 pr-12 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors placeholder:text-gray-600" 
              />
              {/* Botón para mostrar/ocultar */}
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 inset-y-0 flex items-center text-gray-500 hover:text-[#c5a048] transition-colors"
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-xs text-[#c5a048] hover:text-[#e0b85a] transition-colors">
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          {/* Botón Ingresar con Redirección */}
          <Link href="/" className="block w-full">
            <button type="button" className="w-full py-3.5 bg-[#c5a048] text-[#0f172a] font-bold rounded-lg hover:bg-[#e0b85a] transform active:scale-[0.98] transition-all">
              Ingresar
            </button>
          </Link>
        </form>
        
        <p className="mt-8 text-center text-sm text-gray-400">
          ¿No tienes cuenta? <Link href="/register" className="text-[#c5a048] font-semibold hover:underline">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}