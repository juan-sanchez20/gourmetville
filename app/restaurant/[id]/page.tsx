"use client";
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { 
  MapPin, Star, Clock, Phone, Globe, 
  ChevronLeft, Heart, Utensils, Car 
} from 'lucide-react';
import Link from 'next/link';
import { RESTAURANT_DATA } from '../../data/restaurants';

export default function RestaurantDetail() {
  const params = useParams();
  const id = params.id as string;
  
  // Buscar restaurante por ID o usar el 1 por defecto
  const restaurant = RESTAURANT_DATA[id] || RESTAURANT_DATA["1"];
  
  // Estado para las pestañas del menú
  const [activeTab, setActiveTab] = useState('entradas');

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Botón Volver */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#c5a048] mb-6 transition-colors">
          <ChevronLeft size={20} /> Volver al Inicio
        </Link>

        {/* --- HEADER CARD --- */}
        <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-8 mb-8 relative">
          <button className="absolute top-8 right-8 p-3 border border-gray-700 rounded-full hover:bg-gray-800 transition-colors">
            <Heart size={20} className="text-gray-400" />
          </button>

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
            <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">Ubicación</h3>
              <div className="bg-[#0f172a] rounded-xl h-48 flex flex-col items-center justify-center border border-gray-800 group cursor-pointer hover:border-[#c5a048]/30 transition-all">
                <MapPin size={32} className="text-[#c5a048] mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-bold">Mapa Interactivo</p>
                <p className="text-[10px] text-gray-500 mt-1 text-center px-4">{restaurant.address}</p>
              </div>
            </div>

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
          </div>

        </div>
      </div>
    </main>
  );
}