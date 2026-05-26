"use client";
import { useState } from 'react';
import Link from 'next/link';
import {
  Utensils, ChevronLeft, Clock, Search,
  MapPin, Utensils as CuisineIcon, RotateCcw, Trash2, X
} from 'lucide-react';

interface HistoryEntry {
  id: number;
  query: string;
  zone: string;
  cuisine: string;
  resultsCount: number;
  date: Date;
}

const MOCK_HISTORY: HistoryEntry[] = [
  { id: 1, query: 'parrilla', zone: 'Caudal', cuisine: 'Carnes', resultsCount: 3, date: new Date('2026-05-25T14:30:00') },
  { id: 2, query: '', zone: 'Centro', cuisine: 'Todas', resultsCount: 5, date: new Date('2026-05-24T19:15:00') },
  { id: 3, query: 'sushi', zone: 'Amarilo', cuisine: 'Japonesa', resultsCount: 1, date: new Date('2026-05-23T12:00:00') },
  { id: 4, query: 'tipica', zone: 'Todas', cuisine: 'Típica', resultsCount: 4, date: new Date('2026-05-22T20:45:00') },
  { id: 5, query: '', zone: '7 de Agosto', cuisine: 'Todas', resultsCount: 2, date: new Date('2026-05-21T13:20:00') },
  { id: 6, query: 'italiana', zone: 'Todas', cuisine: 'Italiana', resultsCount: 0, date: new Date('2026-05-19T18:05:00') },
];

function timeAgo(date: Date): string {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return 'Hace un momento';
  if (diff < 3600) return `Hace ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `Hace ${Math.floor(diff / 3600)} h`;
  if (diff < 172800) return 'Ayer';
  return date.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
}

function buildSearchUrl(entry: HistoryEntry): string {
  const params = new URLSearchParams();
  if (entry.query) params.set('q', entry.query);
  if (entry.zone !== 'Todas') params.set('zona', entry.zone);
  if (entry.cuisine !== 'Todas') params.set('cocina', entry.cuisine);
  return `/?${params.toString()}`;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryEntry[]>(MOCK_HISTORY);
  const [search, setSearch] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = history.filter(h => {
    const s = search.toLowerCase();
    return (
      h.query.toLowerCase().includes(s) ||
      h.zone.toLowerCase().includes(s) ||
      h.cuisine.toLowerCase().includes(s)
    );
  });

  const removeEntry = (id: number) => setHistory(prev => prev.filter(h => h.id !== id));
  const clearAll = () => { setHistory([]); setConfirmClear(false); };

  // Group by date label
  const grouped: Record<string, HistoryEntry[]> = {};
  filtered.forEach(h => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - h.date.getTime()) / 86400000);
    const label = diff === 0 ? 'Hoy' : diff === 1 ? 'Ayer' : diff < 7 ? 'Esta semana' : 'Anteriores';
    if (!grouped[label]) grouped[label] = [];
    grouped[label].push(h);
  });
  const groupOrder = ['Hoy', 'Ayer', 'Esta semana', 'Anteriores'];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-40 bg-[#0f172a]/90 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Utensils className="text-[#c5a048]" size={22} />
          <span className="text-lg font-bold text-[#c5a048]">GourmetVille</span>
        </div>
        <Link href="/profile" className="flex items-center gap-1 text-sm text-gray-400 hover:text-[#c5a048] transition-colors">
          <ChevronLeft size={16} /> Mi Perfil
        </Link>
      </nav>

      <div className="pt-24 px-6 pb-16 max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <Clock size={28} className="text-[#c5a048]" />
            <h1 className="text-3xl font-bold">Historial</h1>
          </div>
          {history.length > 0 && (
            <button
              onClick={() => setConfirmClear(true)}
              className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 border border-red-900/40 hover:border-red-600 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Trash2 size={14} /> Limpiar todo
            </button>
          )}
        </div>
        <p className="text-gray-400 text-sm mb-8 ml-10">
          {history.length === 0 ? 'Sin búsquedas registradas.' : `${history.length} búsqueda${history.length !== 1 ? 's' : ''} registrada${history.length !== 1 ? 's' : ''}`}
        </p>

        {/* SEARCH FILTER */}
        {history.length > 0 && (
          <div className="relative mb-8">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar en tu historial..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#1e293b] border border-gray-700 rounded-xl outline-none focus:border-[#c5a048] transition-colors text-sm"
            />
          </div>
        )}

        {/* EMPTY STATE */}
        {history.length === 0 && (
          <div className="text-center py-24 flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-[#1e293b] rounded-full flex items-center justify-center border border-gray-800">
              <Clock size={36} className="text-gray-600" />
            </div>
            <p className="text-gray-400 text-lg font-medium">No hay búsquedas aún</p>
            <p className="text-gray-600 text-sm">Tus búsquedas aparecerán aquí automáticamente.</p>
            <Link href="/" className="mt-2 bg-[#c5a048] text-[#0f172a] px-6 py-2.5 rounded-xl font-bold hover:bg-[#d4af37] transition-colors text-sm">
              Explorar restaurantes
            </Link>
          </div>
        )}

        {/* NO RESULTS */}
        {history.length > 0 && filtered.length === 0 && (
          <p className="text-center text-gray-500 py-12">No se encontraron entradas con "{search}".</p>
        )}

        {/* GROUPED HISTORY */}
        {groupOrder.map(label => {
          const entries = grouped[label];
          if (!entries) return null;
          return (
            <div key={label} className="mb-8">
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">{label}</h2>
              <div className="space-y-3">
                {entries.map(entry => (
                  <div key={entry.id}
                    className="bg-[#1e293b]/50 border border-gray-800 rounded-xl p-4 flex items-center gap-4 group hover:border-gray-700 transition-colors">

                    {/* ICON */}
                    <div className="w-10 h-10 bg-[#c5a048]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Search size={16} className="text-[#c5a048]" />
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">
                        {entry.query ? `"${entry.query}"` : 'Búsqueda por filtros'}
                      </p>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        {entry.zone !== 'Todas' && (
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <MapPin size={11} className="text-[#c5a048]" /> {entry.zone}
                          </span>
                        )}
                        {entry.cuisine !== 'Todas' && (
                          <span className="flex items-center gap-1 text-xs text-gray-400">
                            <CuisineIcon size={11} className="text-[#c5a048]" /> {entry.cuisine}
                          </span>
                        )}
                        <span className="text-xs text-gray-600">
                          {entry.resultsCount} resultado{entry.resultsCount !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-600 hidden sm:block">{timeAgo(entry.date)}</span>
                      <Link href={buildSearchUrl(entry)}
                        className="p-2 rounded-lg border border-gray-700 hover:border-[#c5a048] hover:text-[#c5a048] transition-colors"
                        title="Repetir búsqueda">
                        <RotateCcw size={14} />
                      </Link>
                      <button
                        onClick={() => removeEntry(entry.id)}
                        className="p-2 rounded-lg border border-gray-700 hover:border-red-500 hover:text-red-400 transition-colors"
                        title="Eliminar entrada">
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL CONFIRMAR LIMPIAR */}
      {confirmClear && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1e293b] border border-gray-700 rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center">
            <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 size={24} className="text-red-400" />
            </div>
            <h3 className="text-lg font-bold mb-2">¿Limpiar historial?</h3>
            <p className="text-gray-400 text-sm mb-6">Se eliminarán todas las búsquedas registradas. Esta acción no se puede deshacer.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmClear(false)}
                className="flex-1 py-2.5 border border-gray-700 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
                Cancelar
              </button>
              <button onClick={clearAll}
                className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-500 transition-colors">
                Limpiar todo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
