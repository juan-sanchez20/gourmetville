"use client";
import Link from 'next/link';
import { Mail, Lock, User, UtensilsCrossed } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4 font-sans text-white">
      {/* Header con Logo */}
      <div className="flex flex-col items-center mb-8">
        <UtensilsCrossed className="w-12 h-12 text-[#c5a048] mb-2" />
        <h1 className="text-3xl font-bold text-[#c5a048] tracking-tight">GourmetVille</h1>
        <h2 className="text-2xl font-bold mt-6">Crear Cuenta</h2>
        <p className="text-gray-400 mt-1 text-sm">Únete a la comunidad gourmet</p>
      </div>

      {/* Card de Formulario */}
      <div className="bg-[#1e293b]/50 p-8 rounded-xl border border-gray-800 w-full max-w-md backdrop-blur-sm shadow-2xl">
        <form className="space-y-4">
          {/* Nombre Completo */}
          <div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <User size={18} />
              </span>
              <input type="text" placeholder="Nombre Completo" className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors" />
            </div>
          </div>

          {/* Correo */}
          <div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Mail size={18} />
              </span>
              <input type="email" placeholder="Correo Electrónico" className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors" />
            </div>
          </div>

          {/* Contraseña */}
          <div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Lock size={18} />
              </span>
              <input type="password" placeholder="Contraseña" className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors" />
            </div>
          </div>

          {/* Confirmar Contraseña */}
          <div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <Lock size={18} />
              </span>
              <input type="password" placeholder="Confirmar Contraseña" className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors" />
            </div>
          </div>
          
          <div className="flex items-start gap-2 py-2">
            <input type="checkbox" className="mt-1 accent-[#c5a048]" />
            <label className="text-[10px] text-gray-400 leading-tight">
              Acepto la <span className="text-[#c5a048] cursor-pointer">política de privacidad</span> y los <span className="text-[#c5a048] cursor-pointer">términos de servicio</span>
            </label>
          </div>

          {/* Botón Crear Cuenta con Redirección */}
          <Link href="/" className="block w-full">
            <button type="button" className="w-full py-3.5 bg-[#c5a048] text-[#0f172a] font-bold rounded-lg hover:bg-[#e0b85a] transform active:scale-[0.98] transition-all">
              Crear cuenta
            </button>
          </Link>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          ¿Ya tienes cuenta? <Link href="/login" className="text-[#c5a048] font-semibold hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}