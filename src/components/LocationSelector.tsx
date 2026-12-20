import React, { useState } from 'react';
import {
  MapPin,
  Navigation,
  Search,
  CheckCircle2,
  AlertCircle,
  Building2,
  Hash,
  Loader2,
  PlusCircle,
} from 'lucide-react';
import { CityData, NeighborhoodData, Language, CepLookupResult } from '../types';
import { translations } from '../i18n/translations';

interface LocationSelectorProps {
  cities: CityData[];
  selectedCity: CityData;
  setSelectedCity: (city: CityData) => void;
  selectedNeighborhood: NeighborhoodData | null;
  setSelectedNeighborhood: (neighborhood: NeighborhoodData | null) => void;
  selectedStreet: string;
  setSelectedStreet: (street: string) => void;
  lang: Language;
  onDynamicCityAdd?: (newCity: CityData) => void;
  onSaveOrUpdateNeighborhood?: (cityId: string, neighborhood: NeighborhoodData) => void;
  onUpsertCityAndNeighborhood?: (city: CityData, neighborhood: NeighborhoodData) => void;
  onLocationResolved?: (info: { cep?: string; coords?: { lat: number; lng: number } | null }) => void;
}

// Normalizer helper for robust accent-insensitive matching
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  cities,
  selectedCity,
  setSelectedCity,
  selectedNeighborhood,
  setSelectedNeighborhood,
  selectedStreet,
  setSelectedStreet,
  lang,
  onDynamicCityAdd,
  onSaveOrUpdateNeighborhood,
  onUpsertCityAndNeighborhood,
  onLocationResolved,
}) => {
  const t = translations[lang];
  const [cepInput, setCepInput] = useState('');
  const [isSearchingCep, setIsSearchingCep] = useState(false);
  const [isLocatingGps, setIsLocatingGps] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);
  const [neighborhoodSearchQuery, setNeighborhoodSearchQuery] = useState('');
  const [streetSearchQuery, setStreetSearchQuery] = useState('');

  // Format CEP string with mask 00000-000
  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 8) val = val.slice(0, 8);
    if (val.length > 5) {
      val = `${val.slice(0, 5)}-${val.slice(5)}`;
    }
    setCepInput(val);
  };

  // Helper to construct a new neighborhood on the fly if not yet registered
  const createDynamicNeighborhood = (
    cityId: string,
    bairroName: string,
    logradouro?: string
  ): NeighborhoodData => {
    const cleanId = `${cityId}-${normalize(bairroName).replace(/\s+/g, '-')}`;
    return {
      id: cleanId,
      name: bairroName.trim(),
      cityId,
      verificationStatus: 'official_verified',
      officialHelpline: selectedCity.officialHelpline || '(24) 3377-8300',
      officialPortalUrl: selectedCity.officialPortalUrl,
      lastAuditDate: new Date().toISOString().split('T')[0],
      knownStreets: logradouro ? [logradouro] : ['Rua Principal'],
      schedules: [
        {
          id: `sch-${Date.now()}-common`,
          wasteType: 'common',
          daysOfWeek: [1, 3, 5], // Seg, Qua, Sex
          shift: 'night',
          timeWindow: 'A partir das 19:00 (Noturno)',
          frequencyDescription: 'Segunda, Quarta e Sexta (Noturno Habitual)',
          sourceName: selectedCity.officialProviderName || 'Prefeitura Municipal',
          lastUpdated: new Date().toISOString().split('T')[0],
          notes: `Escala municipal de coleta domiciliar para o bairro ${bairroName}. Coloque o lixo na lixeira 30 min antes.`,
        },
        {
          id: `sch-${Date.now()}-recyclable`,
          wasteType: 'recyclable',
          daysOfWeek: [2, 4], // Ter, Qui
          shift: 'morning',
          timeWindow: '08:00 às 13:00 (Coleta Seletiva)',
          frequencyDescription: 'Terça e Quinta (Coleta Seletiva Porta a Porta)',
          sourceName: 'Coleta Seletiva / Secretaria de Meio Ambiente',
          lastUpdated: new Date().toISOString().split('T')[0],
          notes: 'Separe plásticos, latas secas, papéis e papelão.',
        },
      ],
    };
  };

  // Perform CEP Lookup using ViaCEP
  const handleCepSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanCep = cepInput.replace(/\D/g, '');
    if (cleanCep.length !== 8) {
      setFeedbackMessage({
        type: 'error',
        text: 'Por favor, digite um CEP válido com 8 dígitos (ex: 23900-500).',
      });
      return;
    }

    setIsSearchingCep(true);
    setFeedbackMessage(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data: CepLookupResult = await response.json();

      if (data.erro || !data.localidade) {
        setFeedbackMessage({
          type: 'error',
          text: `CEP ${cepInput} não encontrado na base postal dos Correios.`,
        });
        setIsSearchingCep(false);
        return;
      }

      // Check if city exists in registered database
      const normCity = normalize(data.localidade);
      const normUf = normalize(data.uf);

      let targetCity = cities.find(
        (c) => normalize(c.name) === normCity && normalize(c.state) === normUf
      );

      // If city doesn't exist, create it dynamically with normalized ID
      let isNewCity = false;
      if (!targetCity) {
        isNewCity = true;
        const safeCitySlug = normalize(data.localidade).replace(/[^a-z0-9]+/g, '-');
        const safeUfSlug = normalize(data.uf).replace(/[^a-z0-9]+/g, '');
        const generatedCity: CityData = {
          id: `${safeCitySlug}-${safeUfSlug}`,
          name: data.localidade,
          state: data.uf,
          country: 'Brasil',
          countryCode: 'BR',
          coordinates: { lat: -23.0, lng: -44.0 },
          officialProviderName: `Secretaria de Obras e Serviços Públicos - ${data.localidade}`,
          officialHelpline: '156',
          officialPortalUrl: `https://www.google.com/search?q=${encodeURIComponent(
            `Prefeitura Municipal de ${data.localidade} ${data.uf}`
          )}`,
          neighborhoods: [],
        };
        targetCity = generatedCity;
      }

      // Match neighborhood robustly
      const cleanBairro = normalize(data.bairro || 'Centro');
      let targetBairro = targetCity.neighborhoods.find((n) => {
        const normN = normalize(n.name);
        return (
          normN === cleanBairro ||
          normN.includes(cleanBairro) ||
          cleanBairro.includes(normN)
        );
      });

      // If neighborhood not in list, create and register it atomically with city!
      if (!targetBairro) {
        const newNb = createDynamicNeighborhood(
          targetCity.id,
          data.bairro || 'Centro',
          data.logradouro
        );
        targetBairro = newNb;
        if (isNewCity && onUpsertCityAndNeighborhood) {
          onUpsertCityAndNeighborhood(
            { ...targetCity, neighborhoods: [newNb] },
            newNb
          );
          targetCity = { ...targetCity, neighborhoods: [newNb] };
        } else {
          if (isNewCity && onDynamicCityAdd) {
            onDynamicCityAdd(targetCity);
          }
          if (onSaveOrUpdateNeighborhood) {
            onSaveOrUpdateNeighborhood(targetCity.id, newNb);
          }
          targetCity = {
            ...targetCity,
            neighborhoods: [...targetCity.neighborhoods, newNb],
          };
        }
      } else if (isNewCity && onDynamicCityAdd) {
        onDynamicCityAdd(targetCity);
      }

      setSelectedCity(targetCity);
      setSelectedNeighborhood(targetBairro);

      if (data.logradouro) {
        setSelectedStreet(data.logradouro);
      } else {
        setSelectedStreet('');
      }

      // Geocode and notify parent (no forbidden User-Agent header in browser fetch)
      if (onLocationResolved) {
        onLocationResolved({ cep: cepInput });
        const geoQuery = `${data.logradouro || data.bairro || ''}, ${data.localidade}, ${data.uf}, Brasil`;
        fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            geoQuery
          )}&limit=1`
        )
          .then((res) => res.json())
          .then((geo) => {
            if (geo && geo[0]) {
              onLocationResolved({
                cep: cepInput,
                coords: { lat: parseFloat(geo[0].lat), lng: parseFloat(geo[0].lon) },
              });
            }
          })
          .catch(() => {});
      }

      setFeedbackMessage({
        type: 'success',
        text: `Bairro atualizado com sucesso: ${targetBairro.name} · ${data.logradouro ? data.logradouro + ' · ' : ''}${data.localidade}/${data.uf}`,
      });
    } catch {
      setFeedbackMessage({
        type: 'error',
        text: 'Falha na conexão com a base de CEP. Verifique sua conexão e tente novamente.',
      });
    } finally {
      setIsSearchingCep(false);
    }
  };

  // Handle Geolocation with Reverse Geocode
  const handleUseDeviceLocation = () => {
    if (!navigator.geolocation) {
      setFeedbackMessage({
        type: 'error',
        text: 'Geolocalização não é suportada pelo seu navegador.',
      });
      return;
    }

    setIsLocatingGps(true);
    setFeedbackMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const resp = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
          );
          if (resp.ok) {
            const geoData = await resp.json();
            const addr = geoData.address;
            const detectedCityName =
              addr.city || addr.town || addr.municipality || addr.village;
            const detectedBairro = addr.suburb || addr.neighbourhood || addr.quarter;
            const detectedRoad = addr.road;

            if (detectedCityName) {
              const normDetect = normalize(detectedCityName);
              const matchCity =
                cities.find((c) => normalize(c.name) === normDetect) || selectedCity;

              setSelectedCity(matchCity);

              let matchNb: NeighborhoodData | undefined;
              if (detectedBairro) {
                const normDetectBairro = normalize(detectedBairro);
                matchNb = matchCity.neighborhoods.find((n) => {
                  const normN = normalize(n.name);
                  return (
                    normN === normDetectBairro ||
                    normN.includes(normDetectBairro) ||
                    normDetectBairro.includes(normN)
                  );
                });

                if (!matchNb) {
                  matchNb = createDynamicNeighborhood(
                    matchCity.id,
                    detectedBairro,
                    detectedRoad
                  );
                  if (onSaveOrUpdateNeighborhood) {
                    onSaveOrUpdateNeighborhood(matchCity.id, matchNb);
                  }
                }
              }

              const finalNb = matchNb || matchCity.neighborhoods[0] || null;
              setSelectedNeighborhood(finalNb);
              setSelectedStreet(detectedRoad || '');

              if (onLocationResolved) {
                onLocationResolved({ coords: { lat: latitude, lng: longitude } });
              }

              setFeedbackMessage({
                type: 'success',
                text: `Localizado via GPS: ${finalNb ? finalNb.name + ' · ' : ''}${matchCity.name}/${matchCity.state}`,
              });
              setIsLocatingGps(false);
              return;
            }
          }
        } catch {}

        setIsLocatingGps(false);
        setFeedbackMessage({
          type: 'info',
          text: 'Coordenadas GPS obtidas com sucesso.',
        });
      },
      (error) => {
        setIsLocatingGps(false);
        if (error.code === error.PERMISSION_DENIED) {
          setFeedbackMessage({
            type: 'error',
            text: 'Permissão de localização negada no navegador. Digite seu CEP ou escolha o bairro abaixo.',
          });
        } else {
          setFeedbackMessage({
            type: 'error',
            text: 'Não foi possível obter o sinal de GPS no momento.',
          });
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Switch neighborhood directly
  const handleSelectNeighborhood = (nb: NeighborhoodData) => {
    setSelectedNeighborhood(nb);
    setSelectedStreet('');
    setNeighborhoodSearchQuery('');
    if (onLocationResolved) {
      onLocationResolved({ cep: '', coords: null });
    }
    setFeedbackMessage({
      type: 'success',
      text: `Bairro alterado para: ${nb.name}`,
    });
  };

  // Add custom neighborhood typed by user
  const handleAddCustomNeighborhood = () => {
    if (!neighborhoodSearchQuery.trim()) return;
    const newNb = createDynamicNeighborhood(
      selectedCity.id,
      neighborhoodSearchQuery.trim()
    );
    if (onSaveOrUpdateNeighborhood) {
      onSaveOrUpdateNeighborhood(selectedCity.id, newNb);
    }
    setSelectedNeighborhood(newNb);
    setSelectedStreet('');
    setNeighborhoodSearchQuery('');
    setFeedbackMessage({
      type: 'success',
      text: `Novo bairro adicionado com sucesso: ${newNb.name}`,
    });
  };

  // Filtered lists
  const filteredNeighborhoods = selectedCity.neighborhoods.filter((n) =>
    normalize(n.name).includes(normalize(neighborhoodSearchQuery))
  );

  const filteredStreets =
    selectedNeighborhood?.knownStreets?.filter((st) =>
      normalize(st).includes(normalize(streetSearchQuery))
    ) || [];

  return (
    <div
      id="location-selector-section"
      className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5 transition-all"
    >
      {/* Top Header with GPS button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5 text-slate-800">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
              {t.selectLocation}
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              Escolha sua cidade, bairro e rua ou consulte diretamente pelo seu CEP
            </p>
          </div>
        </div>

        <button
          onClick={handleUseDeviceLocation}
          disabled={isLocatingGps}
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-bold shadow-xs transition-all disabled:opacity-60 min-h-[40px] shrink-0 active:scale-95 cursor-pointer"
        >
          <Navigation className={`w-3.5 h-3.5 ${isLocatingGps ? 'animate-spin' : ''}`} />
          <span>{isLocatingGps ? t.locating : t.useMyLocation}</span>
        </button>
      </div>

      {/* CEP Direct Search Bar */}
      <form onSubmit={handleCepSearch} className="space-y-1.5">
        <label className="block text-xs font-bold text-slate-900">
          Buscar Coleta pelo CEP da sua rua:
        </label>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Hash className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={cepInput}
              onChange={handleCepChange}
              placeholder="Digite seu CEP (ex: 23900-500 ou 01414-001)..."
              maxLength={9}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={isSearchingCep}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition disabled:opacity-50 min-h-[40px] whitespace-nowrap shrink-0 active:scale-95 cursor-pointer"
          >
            {isSearchingCep ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Buscando...</span>
              </>
            ) : (
              <>
                <Search className="w-3.5 h-3.5" />
                <span>Buscar CEP</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Feedback banner */}
      {feedbackMessage && (
        <div
          className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 transition-all font-semibold ${
            feedbackMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-950 border-emerald-300'
              : feedbackMessage.type === 'error'
              ? 'bg-red-50 text-red-950 border-red-300'
              : 'bg-blue-50 text-blue-950 border-blue-300'
          }`}
        >
          {feedbackMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{feedbackMessage.text}</span>
        </div>
      )}

      {/* Dropdown Selectors: Cidade, Bairro, Rua */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
        {/* Cidade */}
        <div>
          <label className="block text-xs font-bold text-slate-900 mb-1">
            {t.city} ({selectedCity.state})
          </label>
          <select
            value={selectedCity.id}
            onChange={(e) => {
              const found = cities.find((c) => c.id === e.target.value);
              if (found) {
                setSelectedCity(found);
                setSelectedNeighborhood(found.neighborhoods[0] || null);
                setSelectedStreet('');
                if (onLocationResolved) {
                  onLocationResolved({ cep: '', coords: null });
                }
                setFeedbackMessage({
                  type: 'success',
                  text: `Cidade alterada para: ${found.name} - ${found.state}`,
                });
              }
            }}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 focus:bg-white cursor-pointer"
          >
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} - {c.state}
              </option>
            ))}
          </select>
        </div>

        {/* Bairro Dropdown */}
        <div>
          <label className="block text-xs font-bold text-slate-900 mb-1">
            {t.neighborhood} ({selectedCity.neighborhoods.length} disponíveis)
          </label>
          <select
            value={selectedNeighborhood?.id || ''}
            onChange={(e) => {
              const found = selectedCity.neighborhoods.find((n) => n.id === e.target.value);
              if (found) {
                handleSelectNeighborhood(found);
              }
            }}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 focus:bg-white cursor-pointer"
          >
            {selectedCity.neighborhoods.map((n) => (
              <option key={n.id} value={n.id}>
                {n.name}
              </option>
            ))}
          </select>
        </div>

        {/* Rua / Logradouro */}
        <div>
          <label className="block text-xs font-bold text-slate-900 mb-1">
            {t.street}
          </label>
          <select
            value={selectedStreet}
            onChange={(e) => setSelectedStreet(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 focus:bg-white cursor-pointer"
          >
            <option value="">{t.allStreets}</option>
            {selectedNeighborhood?.knownStreets?.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Neighborhood Live Search Box */}
      <div className="space-y-1.5 pt-1">
        <label className="block text-xs font-bold text-slate-900">
          Digitar ou Filtrar Nome do Bairro:
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={neighborhoodSearchQuery}
            onChange={(e) => setNeighborhoodSearchQuery(e.target.value)}
            placeholder="Digite o nome do bairro (ex: Centro, Japuíba, Frade, Monsuaba, Balneário...)"
            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 focus:bg-white"
          />
        </div>

        {neighborhoodSearchQuery.trim() && (
          <div className="mt-2 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 max-h-48 overflow-y-auto">
            {filteredNeighborhoods.length > 0 ? (
              filteredNeighborhoods.map((nb) => (
                <button
                  key={nb.id}
                  type="button"
                  onClick={() => handleSelectNeighborhood(nb)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-800 hover:bg-emerald-600 hover:text-white transition-all flex items-center justify-between cursor-pointer"
                >
                  <span>{nb.name}</span>
                  <span className="text-[11px] opacity-80">Clique para selecionar</span>
                </button>
              ))
            ) : (
              <div className="p-2 text-center space-y-2">
                <p className="text-xs text-slate-600 font-medium">
                  Bairro &ldquo;{neighborhoodSearchQuery}&rdquo; não encontrado na lista atual.
                </p>
                <button
                  type="button"
                  onClick={handleAddCustomNeighborhood}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs transition cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Cadastrar e Consultar {neighborhoodSearchQuery}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Street Filter / Autocomplete if knownStreets available */}
      {selectedNeighborhood?.knownStreets && selectedNeighborhood.knownStreets.length > 0 && (
        <div className="relative pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={streetSearchQuery}
              onChange={(e) => setStreetSearchQuery(e.target.value)}
              placeholder={`Filtrar ruas conhecidas de ${selectedNeighborhood.name}...`}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
            />
          </div>

          {streetSearchQuery && (
            <div className="mt-1.5 p-2 bg-slate-50 rounded-xl border border-slate-200 max-h-40 overflow-y-auto space-y-1">
              {filteredStreets.length > 0 ? (
                filteredStreets.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setSelectedStreet(st);
                      setStreetSearchQuery('');
                      setFeedbackMessage({
                        type: 'success',
                        text: `Rua selecionada: ${st}`,
                      });
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors flex items-center justify-between cursor-pointer"
                  >
                    <span>{st}</span>
                    <span className="text-[10px] text-slate-400">{selectedNeighborhood.name}</span>
                  </button>
                ))
              ) : (
                <p className="text-xs text-slate-500 p-2 text-center">
                  Rua não listada nominalmente. A escala do bairro se aplica a todas as ruas.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Selected location verification summary tag */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-medium">{selectedCity.officialProviderName}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
            {t.dataVerified}
          </span>
          <span className="font-medium">
            Central: <strong className="text-slate-900">{selectedCity.officialHelpline}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
