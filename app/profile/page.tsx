"use client";
import { useState } from 'react';
import Link from 'next/link';
import {
  Utensils, ChevronLeft, User, Mail, Lock,
  Eye, EyeOff, Check, X, Heart, Clock, Settings
} from 'lucide-react';

type Tab = 'info' | 'password';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('info');

  // Info personal
  const [name, setName] = useState('Juan David Sánchez');
  const [email, setEmail] = useState('juandavid@correo.com');
  const [confirmPass, setConfirmPass] = useState('');
  const [editingInfo, setEditingInfo] = useState(false);
  const [infoForm, setInfoForm] = useState({ name, email });

  // Contraseña
  const [passForm, setPassForm] = useState({ current: '', newPass: '', confirm: '' });
  const [showPass, setShowPass] = useState({ current: false, newPass: false, confirm: false });

  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveInfo = () => {
    if (!infoForm.name.trim() || !infoForm.email.trim()) {
      showToast('Nombre y correo son obligatorios.', 'error'); return;
    }
    if (!infoForm.email.includes('@')) {
      showToast('El correo no tiene formato válido.', 'error'); return;
    }
    if (!confirmPass) {
      showToast('Ingresa tu contraseña actual para guardar cambios.', 'error'); return;
    }
    setName(infoForm.name);
    setEmail(infoForm.email);
    setEditingInfo(false);
    setConfirmPass('');
    showToast('Perfil actualizado correctamente.');
  };

  const handleChangePass = () => {
    if (!passForm.current || !passForm.newPass || !passForm.confirm) {
      showToast('Completa todos los campos.', 'error'); return;
    }
    if (passForm.newPass.length < 8) {
      showToast('La nueva contraseña debe tener al menos 8 caracteres.', 'error'); return;
    }
    if (passForm.newPass !== passForm.confirm) {
      showToast('Las contraseñas no coinciden.', 'error'); return;
    }
    setPassForm({ current: '', newPass: '', confirm: '' });
    showToast('Contraseña actualizada correctamente.');
  };

  const stats = [
    { icon: Heart, label: 'Favoritos', value: 3, href: '/favorites', color: 'text-red-400' },
    { icon: Clock, label: 'Búsquedas', value: 12, href: '/history', color: 'text-blue-400' },
  ];

  const toggleShowPass = (field: keyof typeof showPass) =>
    setShowPass(p => ({ ...p, [field]: !p[field] }));

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-40 bg-[#0f172a]/90 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Utensils className="text-[#c5a048]" size={22} />
          <span className="text-lg font-bold text-[#c5a048]">GourmetVille</span>
        </div>
        <Link href="/" className="flex items-center gap-1 text-sm text-gray-400 hover:text-[#c5a048] transition-colors">
          <ChevronLeft size={16} /> Inicio
        </Link>
      </nav>

      <div className="pt-24 px-6 pb-16 max-w-3xl mx-auto">

        {/* AVATAR HEADER */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
          <div className="w-20 h-20 bg-[#c5a048]/20 border-2 border-[#c5a048]/40 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-3xl font-bold text-[#c5a048]">
              {name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </span>
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold">{name}</h1>
            <p className="text-gray-400 text-sm mt-1">{email}</p>
            <div className="flex gap-4 mt-3 justify-center sm:justify-start">
              {stats.map(s => (
                <Link key={s.label} href={s.href}
                  className="flex items-center gap-1.5 text-sm hover:text-[#c5a048] transition-colors">
                  <s.icon size={15} className={s.color} />
                  <span className="font-bold">{s.value}</span>
                  <span className="text-gray-500">{s.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="flex gap-1 bg-[#1e293b] p-1 rounded-xl mb-8 w-fit">
          {([['info', 'Información personal', User], ['password', 'Contraseña', Lock]] as const).map(([tab, label, Icon]) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all
                ${activeTab === tab ? 'bg-[#c5a048] text-[#0f172a]' : 'text-gray-400 hover:text-white'}`}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {/* TAB: INFO PERSONAL */}
        {activeTab === 'info' && (
          <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold flex items-center gap-2"><Settings size={18} className="text-[#c5a048]" /> Información personal</h2>
              {!editingInfo && (
                <button onClick={() => { setInfoForm({ name, email }); setEditingInfo(true); }}
                  className="text-sm text-[#c5a048] hover:underline font-semibold">
                  Editar
                </button>
              )}
            </div>

            {!editingInfo ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3 p-4 bg-[#0f172a]/60 rounded-xl border border-gray-800">
                  <User size={18} className="text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Nombre</p>
                    <p className="font-semibold">{name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#0f172a]/60 rounded-xl border border-gray-800">
                  <Mail size={18} className="text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Correo electrónico</p>
                    <p className="font-semibold">{email}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Nombre completo</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input type="text" value={infoForm.name} onChange={e => setInfoForm(p => ({ ...p, name: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Correo electrónico</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input type="email" value={infoForm.email} onChange={e => setInfoForm(p => ({ ...p, email: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Confirmar contraseña actual *</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input type="password" placeholder="••••••••" value={confirmPass} onChange={e => setConfirmPass(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors text-sm" />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => { setEditingInfo(false); setConfirmPass(''); }}
                    className="flex-1 py-2.5 border border-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                    <X size={15} /> Cancelar
                  </button>
                  <button onClick={handleSaveInfo}
                    className="flex-1 py-2.5 bg-[#c5a048] text-[#0f172a] rounded-xl text-sm font-bold hover:bg-[#d4af37] transition-colors flex items-center justify-center gap-2">
                    <Check size={15} /> Guardar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: CONTRASEÑA */}
        {activeTab === 'password' && (
          <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2"><Lock size={18} className="text-[#c5a048]" /> Cambiar contraseña</h2>
            <div className="space-y-5">
              {([
                { label: 'Contraseña actual', key: 'current', placeholder: '••••••••' },
                { label: 'Nueva contraseña', key: 'newPass', placeholder: 'Mín. 8 caracteres' },
                { label: 'Confirmar nueva contraseña', key: 'confirm', placeholder: '••••••••' },
              ] as const).map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">{f.label}</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type={showPass[f.key] ? 'text' : 'password'}
                      placeholder={f.placeholder}
                      value={passForm[f.key]}
                      onChange={e => setPassForm(p => ({ ...p, [f.key]: e.target.value }))}
                      className="w-full pl-10 pr-12 py-3 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors text-sm"
                    />
                    <button type="button" onClick={() => toggleShowPass(f.key)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#c5a048] transition-colors">
                      {showPass[f.key] ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              ))}

              {/* STRENGTH INDICATOR */}
              {passForm.newPass && (
                <div>
                  <p className="text-xs text-gray-500 mb-2">Seguridad de la contraseña</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map(level => {
                      const strength = [
                        passForm.newPass.length >= 8,
                        /[A-Z]/.test(passForm.newPass),
                        /[0-9]/.test(passForm.newPass),
                        /[^A-Za-z0-9]/.test(passForm.newPass),
                      ].filter(Boolean).length;
                      return (
                        <div key={level} className={`h-1.5 flex-1 rounded-full transition-colors
                          ${strength >= level
                            ? level <= 1 ? 'bg-red-500' : level <= 2 ? 'bg-orange-400' : level <= 3 ? 'bg-yellow-400' : 'bg-green-500'
                            : 'bg-gray-700'}`} />
                      );
                    })}
                  </div>
                </div>
              )}

              <button onClick={handleChangePass}
                className="w-full py-3 bg-[#c5a048] text-[#0f172a] rounded-xl font-bold hover:bg-[#d4af37] transition-colors mt-2 flex items-center justify-center gap-2">
                <Check size={16} /> Actualizar contraseña
              </button>
            </div>
          </div>
        )}

        {/* LINKS RÁPIDOS */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Link href="/favorites"
            className="bg-[#1e293b]/50 border border-gray-800 rounded-xl p-4 flex items-center gap-3 hover:border-[#c5a048]/40 transition-colors group">
            <Heart size={20} className="text-red-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-semibold text-sm">Mis favoritos</p>
              <p className="text-xs text-gray-500">3 restaurantes</p>
            </div>
          </Link>
          <Link href="/history"
            className="bg-[#1e293b]/50 border border-gray-800 rounded-xl p-4 flex items-center gap-3 hover:border-[#c5a048]/40 transition-colors group">
            <Clock size={20} className="text-blue-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-semibold text-sm">Historial</p>
              <p className="text-xs text-gray-500">12 búsquedas</p>
            </div>
          </Link>
        </div>
      </div>

      {/* TOAST */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl flex items-center gap-2
          ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          {toast.type === 'success' ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}
    </div>
  );
}
