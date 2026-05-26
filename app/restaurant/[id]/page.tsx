"use client";
import { useParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import dynamic from 'next/dynamic';
import {
  MapPin, Star, Clock, Phone, Globe,
  ChevronLeft, Heart, Utensils, Car
} from 'lucide-react';
import Link from 'next/link';
import { RESTAURANT_DATA } from '../../data/restaurants';

// Importar el mapa de forma dinámica para evitar errores SSR con Leaflet
const RestaurantMap = dynamic(() => import('../../map-component/RestaurantMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-56 bg-[#0f172a] rounded-xl border border-gray-800 flex items-center justify-center">
      <div className="flex flex-col items-center gap-2 text-gray-600">
        <MapPin size={28} className="text-[#c5a048] animate-pulse" />
        <p className="text-xs">Cargando mapa...</p>
      </div>
    </div>
  ),
});

export default function RestaurantDetail() {
  const params = useParams();
  const id = params.id as string;

  const restaurant = RESTAURANT_DATA[id] || RESTAURANT_DATA["1"];
  const [activeTab, setActiveTab] = useState('entradas');
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteAnim, setFavoriteAnim] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite(prev => !prev);
    setFavoriteAnim(true);
    setTimeout(() => setFavoriteAnim(false), 400);
  };

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">

        {/* Botón Volver */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#c5a048] mb-6 transition-colors">
          <ChevronLeft size={20} /> Volver al Inicio
        </Link>

        {/* --- HEADER CARD --- */}
        <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-8 mb-8 relative">
          {/* Botón Favorito */}
          <button
            onClick={toggleFavorite}
            className={`absolute top-8 right-8 p-3 border rounded-full transition-all
              ${isFavorite
                ? 'border-[#c5a048] bg-[#c5a048]/10'
                : 'border-gray-700 hover:bg-gray-800'
              } ${favoriteAnim ? 'scale-125' : 'scale-100'}`}
            title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          >
            <Heart
              size={20}
              className={`transition-colors ${isFavorite ? 'text-[#c5a048]' : 'text-gray-400'}`}
              fill={isFavorite ? '#c5a048' : 'none'}
            />
          </button>

          {isFavorite && (
            <span className="absolute top-8 right-20 text-xs text-[#c5a048] font-semibold bg-[#c5a048]/10 px-3 py-1.5 rounded-full border border-[#c5a048]/20">
              Guardado ✓
            </span>
          )}

          <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>

          <div className="flex items-center gap-2 mb-6 text-sm">
            <div className="flex text-[#c5a048]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(parseFloat(restaurant.rating)) ? "#c5a048" : "none"} />
              ))}
            </div>
            <span className="text-gray-400">({restaurant.rating}) • {restaurant.type}</span>
          </div>

          <div className="space-y-3 text-gray-300 text-sm">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-[#c5a048]" />
              <span>{restaurant.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={18} className="text-gray-500" />
              <span>{restaurant.hours}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-gray-500" />
              <span>{restaurant.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe size={18} className="text-gray-500" />
              <span className="text-[#c5a048] cursor-pointer hover:underline">{restaurant.web}</span>
            </div>
          </div>
        </div>

        {/* --- GRID DE CONTENIDO --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* SECCIÓN MENÚ */}
          <div className="lg:col-span-2 bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Utensils size={24} className="text-[#c5a048]" /> Menú
            </h3>

            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
              {['entradas', 'platos', 'postres'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all whitespace-nowrap ${
                    activeTab === tab
                    ? 'bg-[#c5a048] text-[#0f172a]'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {tab === 'platos' ? 'Platos Fuertes' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="space-y-8">
              {restaurant.menu[activeTab]?.map((item: any, index: number) => (
                <div key={index} className="flex justify-between items-start border-b border-gray-800 pb-6 last:border-0">
                  <div className="pr-4">
                    <h4 className="text-lg font-bold text-gray-100">{item.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                  </div>
                  <span className="text-[#c5a048] font-bold whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMNA DERECHA */}
          <div className="space-y-8">

            {/* MAPA INTERACTIVO REAL */}
            <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-[#c5a048]" /> Ubicación
              </h3>
              <RestaurantMap
                address={restaurant.address}
                restaurantName={restaurant.name}
              />
              <p className="text-xs text-gray-500 mt-3 text-center">{restaurant.address}</p>
            </div>

            {/* PARQUEADEROS */}
            <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Car size={20} className="text-[#c5a048]" /> Parqueaderos
              </h3>
              <div className="space-y-4">
                {restaurant.parking.map((p: any, i: number) => (
                  <div key={i} className="flex items-start gap-3 border-l-2 border-[#c5a048]/30 pl-3">
                    <div>
                      <p className="text-sm font-bold">{p.name}</p>
                      <p className="text-[11px] text-gray-500">{p.dist}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ENLACE A FAVORITOS */}
            <Link href="/favorites"
              className="block bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-4 hover:border-[#c5a048]/30 transition-colors text-center group">
              <Heart size={18} className="inline mr-2 text-[#c5a048] group-hover:scale-110 transition-transform" />
              <span className="text-sm font-semibold">Ver mis favoritos</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
