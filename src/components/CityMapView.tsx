import React, { useState } from 'react';
import { Compass, Building, MapPin, Radio, CheckCircle2 } from 'lucide-react';
import { CityData, NeighborhoodData } from '../types';

interface CityMapViewProps {
  city: CityData;
  neighborhood: NeighborhoodData | null;
  street: string;
  cep?: string;
  userCoords?: { lat: number; lng: number } | null;
}

export const CityMapView: React.FC<CityMapViewProps> = ({
  city,
  neighborhood,
  street,
  cep,
  userCoords,
}) => {
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');
  const [viewFocus, setViewFocus] = useState<'neighborhood' | 'cityhall'>('neighborhood');

  // Format queries
  const neighborhoodQuery = street
    ? `${street}, ${neighborhood?.name || ''}, ${city.name} - ${city.state}, Brasil`
    : neighborhood?.name
    ? `${neighborhood.name}, ${city.name} - ${city.state}, Brasil`
    : `${city.name} - ${city.state}, Brasil`;

  const cityHallQuery = `Prefeitura Municipal de ${city.name}, ${city.name} - ${city.state}, Brasil`;

  const activeQuery = viewFocus === 'cityhall' ? cityHallQuery : neighborhoodQuery;

  // Google Maps embed URL
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    activeQuery
  )}&t=${mapType === 'satellite' ? 'k' : 'm'}&z=${viewFocus === 'cityhall' ? 16 : 15}&output=embed`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Top Header */}
      <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Google Maps da Sua Região
              </h3>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
                <span>Atualizado em Tempo Real</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {city.name} - {city.state} · {neighborhood?.name || 'Bairro'} {street ? `· ${street}` : ''} {cep ? `· CEP: ${cep}` : ''}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Focal View: Bairro vs Prefeitura */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setViewFocus('neighborhood')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition ${
                viewFocus === 'neighborhood'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>Ver Bairro</span>
            </button>
            <button
              onClick={() => setViewFocus('cityhall')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition ${
                viewFocus === 'cityhall'
                  ? 'bg-white text-blue-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building className="w-3 h-3" />
              <span>Ver Prefeitura</span>
            </button>
          </div>

          {/* Map Type: Ruas vs Satélite */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setMapType('roadmap')}
              className={`px-2.5 py-1 rounded-lg transition ${
                mapType === 'roadmap' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Ruas
            </button>
            <button
              onClick={() => setMapType('satellite')}
              className={`px-2.5 py-1 rounded-lg transition ${
                mapType === 'satellite' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Satélite
            </button>
          </div>
        </div>
      </div>

      {/* Main Map Frame */}
      <div className="relative w-full h-[450px] sm:h-[520px] bg-slate-100 overflow-hidden">
        <iframe
          title={`Google Maps de ${activeQuery}`}
          src={embedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Bottom Summary Strip */}
      <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-slate-600 font-medium block text-xs">Bairro e Região:</span>
          <span className="font-bold text-slate-900 text-xs sm:text-sm truncate block mt-0.5">
            {neighborhood?.name || city.name} ({city.name} - {city.state})
          </span>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-slate-600 font-medium block text-xs">Órgão Responsável:</span>
          <span className="font-bold text-slate-900 text-xs sm:text-sm block truncate mt-0.5">
            {city.officialProviderName}
          </span>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-slate-600 font-medium block text-xs">Canal Oficial da Prefeitura:</span>
          <span className="font-bold text-emerald-800 text-xs sm:text-sm flex items-center gap-1.5 mt-0.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{city.officialHelpline}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
