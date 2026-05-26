"use client";
import { useState } from 'react';
import Link from 'next/link';
import { Heart, Utensils, ChevronLeft, MapPin, Star, Trash2, Search } from 'lucide-react';

interface FavoriteRestaurant {
  id: number;
  name: string;
  type: string;
  zone: string;
  rating: number;
  price: string;
  img: string;
}

const MOCK_FAVORITES: FavoriteRestaurant[] = [
  { id: 1, name: 'La Especial', type: 'Carnes', zone: 'Caudal', rating: 4.8, price: '$$$', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500' },
  { id: 2, name: 'Sabor Llanero', type: 'Típica', zone: 'Centro', rating: 4.9, price: '$$', img: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=500' },
  { id: 3, name: 'Sushi Villavo', type: 'Japonesa', zone: 'Amarilo', rating: 4.7, price: '$$$', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500' },
];

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteRestaurant[]>(MOCK_FAVORITES);
  const [search, setSearch] = useState('');
  const [removingId, setRemovingId] = useState<number | null>(null);

  const filtered = favorites.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.type.toLowerCase().includes(search.toLowerCase()) ||
    f.zone.toLowerCase().includes(search.toLowerCase())
  );

  const removeFavorite = (id: number) => {
    setRemovingId(id);
    setTimeout(() => {
      setFavorites(prev => prev.filter(f => f.id !== id));
      setRemovingId(null);
    }, 300);
  };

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

      <div className="pt-24 px-6 pb-16 max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-2">
          <Heart size={28} className="text-[#c5a048]" fill="#c5a048" />
          <h1 className="text-3xl font-bold">Mis Favoritos</h1>
        </div>
        <p className="text-gray-400 text-sm mb-8">
          {favorites.length === 0
            ? 'Aún no tienes restaurantes guardados.'
            : `${favorites.length} restaurante${favorites.length !== 1 ? 's' : ''} guardado${favorites.length !== 1 ? 's' : ''}`}
        </p>

        {/* SEARCH */}
        {favorites.length > 0 && (
          <div className="relative mb-8">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar en tus favoritos..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-[#1e293b] border border-gray-700 rounded-xl outline-none focus:border-[#c5a048] transition-colors text-sm"
            />
          </div>
        )}

        {/* EMPTY STATE */}
        {favorites.length === 0 && (
          <div className="text-center py-24 flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-[#1e293b] rounded-full flex items-center justify-center border border-gray-800">
              <Heart size={36} className="text-gray-600" />
            </div>
            <p className="text-gray-400 text-lg font-medium">No tienes favoritos aún</p>
            <p className="text-gray-600 text-sm">Guarda restaurantes desde su ficha para verlos aquí.</p>
            <Link href="/" className="mt-2 bg-[#c5a048] text-[#0f172a] px-6 py-2.5 rounded-xl font-bold hover:bg-[#d4af37] transition-colors text-sm">
              Explorar restaurantes
            </Link>
          </div>
        )}

        {/* NO RESULTS */}
        {favorites.length > 0 && filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            No se encontraron favoritos con "{search}".
          </div>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(r => (
            <div
              key={r.id}
              className={`bg-[#1e293b]/50 border border-gray-800 rounded-2xl overflow-hidden group transition-all duration-300
                ${removingId === r.id ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden h-44">
                <img
                  src={r.img}
                  alt={r.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button
                  onClick={() => removeFavorite(r.id)}
                  className="absolute top-3 right-3 p-2 bg-black/60 rounded-full hover:bg-red-600 transition-colors group/btn"
                  title="Quitar de favoritos"
                >
                  <Trash2 size={15} className="text-white" />
                </button>
                <div className="absolute top-3 left-3">
                  <Heart size={18} fill="#c5a048" className="text-[#c5a048]" />
                </div>
              </div>

              {/* INFO */}
              <div className="p-5">
                <h3 className="text-lg font-bold mb-1 group-hover:text-[#c5a048] transition-colors">{r.name}</h3>
                <p className="text-gray-400 text-sm mb-3 flex items-center gap-1">
                  <MapPin size={13} className="text-[#c5a048]" /> {r.zone} · {r.type}
                </p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-[#c5a048] font-bold text-sm">
                    <Star size={14} fill="#c5a048" /> {r.rating}
                  </span>
                  <span className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-400">{r.price}</span>
                </div>
                <Link
                  href={`/restaurant/${r.id}`}
                  className="mt-4 block text-center text-sm font-semibold border border-[#c5a048]/40 text-[#c5a048] py-2 rounded-lg hover:bg-[#c5a048] hover:text-[#0f172a] transition-all"
                >
                  Ver ficha
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
