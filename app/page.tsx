"use client";
import { useState, useEffect } from 'react';
import { Search, MapPin, Utensils, ChevronDown, User, Heart, Clock, Shield } from 'lucide-react';
import Link from 'next/link';

interface Restaurant {
  id: number;
  name: string;
  type: string;
  price: string;
  rating: number;
  img: string;
  location: string;
}

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [selectedZona, setSelectedZona] = useState("Todas");
  const [selectedCocina, setSelectedCocina] = useState("Todas");
  const [showZonas, setShowZonas] = useState(false);
  const [showCocinas, setShowCocinas] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const zonas = ["Todas", "Caudal", "Centro", "Amarilo", "7 de Agosto"];
  const cocinas = ["Todas", "Italiana", "Carnes", "Típica", "Japonesa"];

  useEffect(() => {
    const mockData: Restaurant[] = [
      { id: 1, name: "La Especial", type: "Carnes", price: "$$$", rating: 4.8, location: "Caudal", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500" },
      { id: 2, name: "Sabor Llanero", type: "Típica", price: "$$", rating: 4.9, location: "Centro", img: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=500" },
      { id: 3, name: "Sushi Villavo", type: "Japonesa", price: "$$$", rating: 4.7, location: "Amarilo", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500" },
    ];
    setRestaurants(mockData);
  }, []);

  const handleSearch = () => setActiveSearch(inputValue);

  const filtered = restaurants.filter(r => {
    const matchesText = r.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
                       r.type.toLowerCase().includes(activeSearch.toLowerCase());
    const matchesZona = selectedZona === "Todas" || r.location === selectedZona;
    const matchesCocina = selectedCocina === "Todas" || r.type === selectedCocina;
    return matchesText && matchesZona && matchesCocina;
  });

  return (
    <main className="min-h-screen bg-[#0f172a] text-white">

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Utensils className="text-[#c5a048]" size={24} />
          <span className="text-xl font-bold text-[#c5a048] tracking-tight">GourmetVille</span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm hover:text-[#c5a048] transition-colors hidden md:block">Inicio</Link>
          <Link href="/login" className="text-sm hover:text-[#c5a048] transition-colors font-medium hidden md:block">Iniciar Sesión</Link>

          {/* MENÚ DE USUARIO */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="bg-[#c5a048] text-[#0f172a] px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#d4af37] transition-all flex items-center gap-2"
            >
              <User size={16} /> Mi cuenta
            </button>
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-[#1e293b] border border-gray-700 rounded-xl overflow-hidden shadow-2xl z-50">
                <Link href="/profile" onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#c5a048]/10 hover:text-[#c5a048] transition-colors">
                  <User size={16} /> Mi perfil
                </Link>
                <Link href="/favorites" onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#c5a048]/10 hover:text-[#c5a048] transition-colors">
                  <Heart size={16} /> Mis favoritos
                </Link>
                <Link href="/history" onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#c5a048]/10 hover:text-[#c5a048] transition-colors">
                  <Clock size={16} /> Historial
                </Link>
                <div className="border-t border-gray-800 my-1" />
                <Link href="/admin" onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#c5a048]/10 hover:text-[#c5a048] transition-colors text-gray-400">
                  <Shield size={16} /> Panel Admin
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[75vh] flex flex-col items-center justify-center text-center px-4 pt-20">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200" className="w-full h-full object-cover opacity-20" alt="Villavicencio Gourmet" />
        </div>

        <div className="relative z-10 w-full max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            Descubre los mejores <br /> restaurantes gourmet de <br />
            <span className="text-[#c5a048]">Villavicencio</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl italic mb-10">
            Experiencias gastronómicas únicas en el corazón del Meta
          </p>

          {/* BARRA DE BÚSQUEDA */}
          <div className="bg-[#1e293b] p-2 rounded-2xl border border-gray-700 flex flex-col md:flex-row items-center gap-3 shadow-2xl relative">
            <div className="flex items-center flex-1 px-4 w-full">
              <Search className="text-gray-500 mr-3" size={22} />
              <input
                type="text"
                placeholder="Buscar por nombre..."
                className="bg-transparent border-none outline-none w-full py-3 text-gray-200"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              {/* ZONA */}
              <div className="relative flex-1">
                <button
                  onClick={() => { setShowZonas(!showZonas); setShowCocinas(false); setShowUserMenu(false); }}
                  className="w-full flex items-center justify-between gap-2 px-4 py-3 bg-[#2d3748] rounded-xl text-sm font-medium hover:bg-[#3d4758] transition-all"
                >
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#c5a048]" />{selectedZona}
                  </div>
                  <ChevronDown size={14} />
                </button>
                {showZonas && (
                  <div className="absolute top-full mt-2 w-full bg-[#1e293b] border border-gray-700 rounded-xl overflow-hidden z-50 shadow-xl">
                    {zonas.map(z => (
                      <div key={z} className="px-4 py-2 hover:bg-[#c5a048] hover:text-black cursor-pointer text-sm"
                        onClick={() => { setSelectedZona(z); setShowZonas(false); }}>{z}</div>
                    ))}
                  </div>
                )}
              </div>

              {/* COCINA */}
              <div className="relative flex-1">
                <button
                  onClick={() => { setShowCocinas(!showCocinas); setShowZonas(false); setShowUserMenu(false); }}
                  className="w-full flex items-center justify-between gap-2 px-4 py-3 bg-[#2d3748] rounded-xl text-sm font-medium hover:bg-[#3d4758] transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Utensils size={16} className="text-[#c5a048]" />{selectedCocina}
                  </div>
                  <ChevronDown size={14} />
                </button>
                {showCocinas && (
                  <div className="absolute top-full mt-2 w-full bg-[#1e293b] border border-gray-700 rounded-xl overflow-hidden z-50 shadow-xl">
                    {cocinas.map(c => (
                      <div key={c} className="px-4 py-2 hover:bg-[#c5a048] hover:text-black cursor-pointer text-sm"
                        onClick={() => { setSelectedCocina(c); setShowCocinas(false); }}>{c}</div>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleSearch}
                className="bg-[#c5a048] text-[#0f172a] px-8 py-3 rounded-xl font-bold hover:bg-[#d4af37] transition-all active:scale-95"
              >
                Buscar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN DE RESULTADOS --- */}
      <section className="p-10 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {activeSearch || selectedZona !== 'Todas' || selectedCocina !== 'Todas'
              ? `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''}`
              : 'Restaurantes Destacados'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map(res => (
            <Link href={`/restaurant/${res.id}`} key={res.id}>
              <div className="bg-[#1e293b]/40 rounded-2xl border border-gray-800 p-4 hover:border-[#c5a048] transition-colors group cursor-pointer h-full">
                <div className="overflow-hidden rounded-xl mb-4">
                  <img src={res.img} className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-500" alt={res.name} />
                </div>
                <h4 className="text-xl font-bold mb-1 group-hover:text-[#c5a048] transition-colors">{res.name}</h4>
                <p className="text-gray-400 text-sm mb-3">{res.type} • {res.location}</p>
                <div className="flex justify-between items-center">
                  <span className="text-[#c5a048] font-bold">⭐ {res.rating}</span>
                  <span className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-400">{res.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500">No se encontraron restaurantes con esos filtros.</p>
          </div>
        )}
      </section>
    </main>
  );
}
