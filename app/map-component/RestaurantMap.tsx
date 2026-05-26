"use client";
import { useEffect, useRef } from 'react';

interface MapProps {
  address: string;
  restaurantName: string;
  lat?: number;
  lng?: number;
}

// Coordenadas de ejemplo por zona de Villavicencio
const ZONE_COORDS: Record<string, [number, number]> = {
  'Caudal':     [4.1535, -73.6322],
  'Centro':     [4.1534, -73.6365],
  'Amarilo':    [4.1420, -73.6280],
  '7 de Agosto':[4.1580, -73.6290],
};

export default function RestaurantMap({ address, restaurantName, lat, lng }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  // Detectar zona desde la dirección para usar coordenadas de referencia
  const getCoords = (): [number, number] => {
    if (lat && lng) return [lat, lng];
    for (const [zone, coords] of Object.entries(ZONE_COORDS)) {
      if (address.toLowerCase().includes(zone.toLowerCase())) return coords;
    }
    // Default: centro de Villavicencio
    return [4.1534, -73.6365];
  };

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Cargar Leaflet dinámicamente (evita errores SSR)
    const loadLeaflet = async () => {
      const L = (await import('leaflet')).default;

      // Importar CSS de Leaflet
      if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      // Fix del ícono por defecto de Leaflet en Next.js
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const [coordLat, coordLng] = getCoords();

      // Inicializar mapa
      const map = L.map(mapRef.current!, {
        center: [coordLat, coordLng],
        zoom: 16,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      // Tile layer con estilo oscuro compatible con el diseño
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19,
      }).addTo(map);

      // Ícono personalizado con los colores del proyecto
      const customIcon = L.divIcon({
        className: '',
        html: `
          <div style="
            width: 36px; height: 36px;
            background: #c5a048;
            border: 3px solid #0f172a;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 4px 12px rgba(197,160,72,0.5);
            display: flex; align-items: center; justify-content: center;
          ">
            <div style="
              transform: rotate(45deg);
              color: #0f172a;
              font-size: 14px;
              font-weight: bold;
              line-height: 1;
            ">🍽</div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -40],
      });

      // Marcador con popup
      L.marker([coordLat, coordLng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div style="
            font-family: sans-serif;
            background: #1e293b;
            color: #fff;
            border: none;
            border-radius: 10px;
            padding: 2px;
            min-width: 180px;
          ">
            <p style="font-weight: bold; font-size: 14px; margin: 0 0 4px; color: #c5a048;">${restaurantName}</p>
            <p style="font-size: 12px; color: #94a3b8; margin: 0;">${address}</p>
          </div>
        `, {
          className: 'custom-popup',
          maxWidth: 220,
        })
        .openPopup();

      mapInstanceRef.current = map;
    };

    loadLeaflet();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <style>{`
        .custom-popup .leaflet-popup-content-wrapper {
          background: #1e293b !important;
          border: 1px solid #374151 !important;
          border-radius: 12px !important;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important;
          color: #fff !important;
        }
        .custom-popup .leaflet-popup-tip {
          background: #1e293b !important;
        }
        .custom-popup .leaflet-popup-close-button {
          color: #94a3b8 !important;
        }
        .leaflet-control-attribution {
          background: rgba(15,23,42,0.8) !important;
          color: #475569 !important;
          font-size: 10px !important;
        }
        .leaflet-control-attribution a {
          color: #c5a048 !important;
        }
        .leaflet-control-zoom a {
          background: #1e293b !important;
          color: #c5a048 !important;
          border-color: #374151 !important;
        }
        .leaflet-control-zoom a:hover {
          background: #c5a048 !important;
          color: #0f172a !important;
        }
      `}</style>
      <div
        ref={mapRef}
        className="w-full rounded-xl overflow-hidden border border-gray-800"
        style={{ height: '220px' }}
      />
    </>
  );
}
