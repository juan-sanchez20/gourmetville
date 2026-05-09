"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, UtensilsCrossed, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  
  // Estados para visibilidad y datos
  const [showPass, setShowPass] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validación de reglas
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (formData.name.length < 3) newErrors.name = "El nombre es muy corto";
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email inválido";
    if (formData.password.length < 6) newErrors.password = "Mínimo 6 caracteres";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate() && acceptedTerms) {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4 text-white">
      <div className="flex flex-col items-center mb-8">
        <UtensilsCrossed className="w-12 h-12 text-[#c5a048] mb-2" />
        <h1 className="text-3xl font-bold text-[#c5a048]">GourmetVille</h1>
        <h2 className="text-2xl font-bold mt-4">Crear Cuenta</h2>
      </div>

      <div className="bg-[#1e293b]/50 p-8 rounded-xl border border-gray-800 w-full max-w-md backdrop-blur-sm shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Nombre */}
          <div>
            <div className="relative">
              <User className="absolute left-3 top-3.5 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Nombre Completo" 
                className={`w-full pl-10 pr-4 py-3 bg-[#0f172a] border ${errors.name ? 'border-red-500' : 'border-gray-700'} rounded-lg outline-none focus:border-[#c5a048]`}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-gray-500" size={18} />
              <input 
                type="email" 
                placeholder="Correo Electrónico" 
                className={`w-full pl-10 pr-4 py-3 bg-[#0f172a] border ${errors.email ? 'border-red-500' : 'border-gray-700'} rounded-lg outline-none focus:border-[#c5a048]`}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>}
          </div>

          {/* Contraseña con Ojo */}
          <div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-500" size={18} />
              <input 
                type={showPass ? "text" : "password"} 
                placeholder="Contraseña" 
                className={`w-full pl-10 pr-12 py-3 bg-[#0f172a] border ${errors.password ? 'border-red-500' : 'border-gray-700'} rounded-lg outline-none focus:border-[#c5a048]`}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-3.5 text-gray-500 hover:text-[#c5a048]"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-[10px] mt-1">{errors.password}</p>}
          </div>

          {/* Confirmar Contraseña */}
          <div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-500" size={18} />
              <input 
                type="password" 
                placeholder="Confirmar Contraseña" 
                className={`w-full pl-10 pr-4 py-3 bg-[#0f172a] border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-700'} rounded-lg outline-none focus:border-[#c5a048]`}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
            {errors.confirmPassword && <p className="text-red-500 text-[10px] mt-1">{errors.confirmPassword}</p>}
          </div>
          
          {/* Checkbox funcional */}
          <div className="flex items-start gap-2 py-2">
            <input 
              type="checkbox" 
              className="mt-1 accent-[#c5a048] cursor-pointer"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
            />
            <label className="text-[10px] text-gray-400 leading-tight">
              Acepto la <span className="text-[#c5a048] cursor-pointer hover:underline">política de privacidad</span> y los <span className="text-[#c5a048] cursor-pointer hover:underline">términos de servicio</span>
            </label>
          </div>

          {/* Botón condicional */}
          <button 
            type="submit" 
            disabled={!acceptedTerms}
            className={`w-full py-3.5 font-bold rounded-lg transition-all ${
              acceptedTerms 
              ? 'bg-[#c5a048] text-[#0f172a] hover:bg-[#e0b85a] active:scale-95' 
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            Crear cuenta
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          ¿Ya tienes cuenta? <Link href="/login" className="text-[#c5a048] font-semibold hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}