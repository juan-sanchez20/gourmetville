"use client";
import { useState } from 'react';
import Link from 'next/link';
import {
  Utensils, Plus, Pencil, Trash2, X, Check,
  ChevronLeft, Search, MapPin, Clock, Phone
} from 'lucide-react';

interface Restaurant {
  id: number;
  name: string;
  type: string;
  zone: string;
  address: string;
  hours: string;
  phone: string;
  price: string;
  rating: number;
}

const INITIAL_DATA: Restaurant[] = [
  { id: 1, name: 'La Especial', type: 'Carnes', zone: 'Caudal', address: 'Calle 15 # 40-12', hours: '12:00 PM - 10:00 PM', phone: '+57 310 123 4567', price: '$$$', rating: 4.8 },
  { id: 2, name: 'Sabor Llanero', type: 'Típica', zone: 'Centro', address: 'Calle 40 #32-15', hours: '11:00 AM - 9:00 PM', phone: '+57 315 987 6543', price: '$$', rating: 4.9 },
  { id: 3, name: 'Sushi Villavo', type: 'Japonesa', zone: 'Amarilo', address: 'C.C. Amarilo, Local 204', hours: '12:00 PM - 10:30 PM', phone: '+57 320 456 7890', price: '$$$', rating: 4.7 },
];

const ZONES = ['Caudal', 'Centro', 'Amarilo', '7 de Agosto'];
const TYPES = ['Carnes', 'Típica', 'Japonesa', 'Italiana', 'Mexicana', 'Vegetariana'];
const PRICES = ['$', '$$', '$$$', '$$$$'];

const EMPTY_FORM = { name: '', type: 'Carnes', zone: 'Caudal', address: '', hours: '', phone: '', price: '$$', rating: 4.5 };

export default function AdminPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(INITIAL_DATA);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (r: Restaurant) => {
    setForm({ name: r.name, type: r.type, zone: r.zone, address: r.address, hours: r.hours, phone: r.phone, price: r.price, rating: r.rating });
    setEditingId(r.id);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.address.trim() || !form.hours.trim() || !form.phone.trim()) {
      showToast('Completa todos los campos obligatorios.', 'error');
      return;
    }
    if (editingId !== null) {
      setRestaurants(prev => prev.map(r => r.id === editingId ? { ...r, ...form } : r));
      showToast('Restaurante actualizado correctamente.');
    } else {
      const newId = Math.max(...restaurants.map(r => r.id), 0) + 1;
      setRestaurants(prev => [...prev, { id: newId, ...form }]);
      showToast('Restaurante registrado correctamente.');
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    setRestaurants(prev => prev.filter(r => r.id !== deleteId));
    setDeleteId(null);
    showToast('Restaurante eliminado.');
  };

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.zone.toLowerCase().includes(search.toLowerCase()) ||
    r.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-40 bg-[#0f172a]/90 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Utensils className="text-[#c5a048]" size={22} />
          <span className="text-lg font-bold text-[#c5a048]">GourmetVille</span>
          <span className="ml-2 text-xs bg-[#c5a048]/20 text-[#c5a048] px-2 py-0.5 rounded-full font-semibold">Admin</span>
        </div>
        <Link href="/" className="flex items-center gap-1 text-sm text-gray-400 hover:text-[#c5a048] transition-colors">
          <ChevronLeft size={16} /> Volver al inicio
        </Link>
      </nav>

      <div className="pt-24 px-6 pb-16 max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Panel de Administrador</h1>
            <p className="text-gray-400 mt-1 text-sm">{restaurants.length} restaurantes registrados</p>
          </div>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-[#c5a048] text-[#0f172a] px-5 py-2.5 rounded-xl font-bold hover:bg-[#d4af37] transition-all active:scale-95"
          >
            <Plus size={18} /> Nuevo Restaurante
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: restaurants.length, color: 'text-[#c5a048]' },
            { label: 'Mejor rating', value: Math.max(...restaurants.map(r => r.rating)).toFixed(1) + ' ⭐', color: 'text-green-400' },
            { label: 'Zonas cubiertas', value: new Set(restaurants.map(r => r.zone)).size, color: 'text-blue-400' },
            { label: 'Tipos de cocina', value: new Set(restaurants.map(r => r.type)).size, color: 'text-purple-400' },
          ].map(s => (
            <div key={s.label} className="bg-[#1e293b]/50 border border-gray-800 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* SEARCH */}
        <div className="relative mb-6">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar por nombre, zona o tipo de cocina..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#1e293b] border border-gray-700 rounded-xl outline-none focus:border-[#c5a048] transition-colors text-sm"
          />
        </div>

        {/* TABLE */}
        <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800 bg-[#0f172a]/60">
                  <th className="text-left px-6 py-4 text-gray-400 font-semibold">Restaurante</th>
                  <th className="text-left px-4 py-4 text-gray-400 font-semibold hidden md:table-cell">Zona</th>
                  <th className="text-left px-4 py-4 text-gray-400 font-semibold hidden lg:table-cell">Contacto</th>
                  <th className="text-left px-4 py-4 text-gray-400 font-semibold hidden md:table-cell">Precio</th>
                  <th className="text-left px-4 py-4 text-gray-400 font-semibold">Rating</th>
                  <th className="text-right px-6 py-4 text-gray-400 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-16 text-gray-500">No se encontraron restaurantes.</td>
                  </tr>
                )}
                {filtered.map((r, i) => (
                  <tr key={r.id} className={`border-b border-gray-800/50 hover:bg-[#c5a048]/5 transition-colors ${i % 2 === 0 ? '' : 'bg-[#0f172a]/20'}`}>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-white">{r.name}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{r.type}</p>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="flex items-center gap-1 text-gray-300">
                        <MapPin size={14} className="text-[#c5a048]" />{r.zone}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <p className="text-gray-400 flex items-center gap-1"><Clock size={13} /> {r.hours}</p>
                      <p className="text-gray-500 text-xs flex items-center gap-1 mt-1"><Phone size={13} /> {r.phone}</p>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="text-[#c5a048] font-bold">{r.price}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-green-400 font-bold">⭐ {r.rating}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(r)}
                          className="p-2 rounded-lg border border-gray-700 hover:border-[#c5a048] hover:text-[#c5a048] transition-colors"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteId(r.id)}
                          className="p-2 rounded-lg border border-gray-700 hover:border-red-500 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL CREAR / EDITAR */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1e293b] border border-gray-700 rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <h2 className="text-lg font-bold">{editingId ? 'Editar Restaurante' : 'Nuevo Restaurante'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {[
                { label: 'Nombre del restaurante *', key: 'name', placeholder: 'Ej: La Especial' },
                { label: 'Dirección *', key: 'address', placeholder: 'Ej: Calle 15 # 40-12' },
                { label: 'Horario *', key: 'hours', placeholder: 'Ej: 12:00 PM - 10:00 PM' },
                { label: 'Teléfono *', key: 'phone', placeholder: 'Ej: +57 310 123 4567' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">{f.label}</label>
                  <input
                    type="text"
                    placeholder={f.placeholder}
                    value={(form as any)[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] transition-colors text-sm"
                  />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Zona</label>
                  <select value={form.zone} onChange={e => setForm(p => ({ ...p, zone: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] text-sm">
                    {ZONES.map(z => <option key={z}>{z}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Tipo de cocina</label>
                  <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] text-sm">
                    {TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Precio</label>
                  <select value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] text-sm">
                    {PRICES.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5 text-gray-300 uppercase tracking-wider">Rating (0-5)</label>
                  <input type="number" min={0} max={5} step={0.1} value={form.rating}
                    onChange={e => setForm(p => ({ ...p, rating: parseFloat(e.target.value) }))}
                    className="w-full px-4 py-2.5 bg-[#0f172a] border border-gray-700 rounded-lg outline-none focus:border-[#c5a048] text-sm" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-800">
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 border border-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
                Cancelar
              </button>
              <button onClick={handleSave}
                className="flex-1 py-2.5 bg-[#c5a048] text-[#0f172a] rounded-xl text-sm font-bold hover:bg-[#d4af37] transition-colors flex items-center justify-center gap-2">
                <Check size={16} /> {editingId ? 'Guardar cambios' : 'Registrar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CONFIRMAR ELIMINAR */}
      {deleteId !== null && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1e293b] border border-gray-700 rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center">
            <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 size={24} className="text-red-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">¿Eliminar restaurante?</h3>
            <p className="text-gray-400 text-sm mb-6">Esta acción no se puede deshacer.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)}
                className="flex-1 py-2.5 border border-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
                Cancelar
              </button>
              <button onClick={handleDelete}
                className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-500 transition-colors">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-semibold shadow-2xl flex items-center gap-2 transition-all
          ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
          {toast.type === 'success' ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}
    </div>
  );
}
