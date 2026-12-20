import React, { useState } from 'react';
import { BookOpen, Search, Recycle, Trash2, AlertCircle, CheckCircle2, MapPin, Sparkles, HelpCircle } from 'lucide-react';
import { RECYCLING_ITEMS } from '../data/mockData';
import { Language, WasteType, RecyclingItem } from '../types';
import { translations } from '../i18n/translations';
import ecoRecyclingMapImg from '../assets/images/eco_recycling_map_1791660680383.jpg';

interface RecyclingGuideProps {
  lang: Language;
}

export const RecyclingGuide: React.FC<RecyclingGuideProps> = ({ lang }) => {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredItems = RECYCLING_ITEMS.filter((item) => {
    const itemName = item.name[lang] || item.name['pt-BR'];
    const matchesSearch = itemName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getBinBadge = (color: RecyclingItem['binColor']) => {
    switch (color) {
      case 'red':
        return { label: 'Lixeira Vermelha (Plástico)', bg: 'bg-red-50 text-red-800 border-red-200' };
      case 'blue':
        return { label: 'Lixeira Azul (Papel)', bg: 'bg-blue-50 text-blue-800 border-blue-200' };
      case 'green':
        return { label: 'Lixeira Verde (Vidro)', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'yellow':
        return { label: 'Lixeira Amarela (Metal)', bg: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'brown':
        return { label: 'Lixeira Marrom (Orgânico)', bg: 'bg-amber-900/10 text-amber-950 border-amber-300' };
      case 'orange':
        return { label: 'Descarte Especial (Ponto de Coleta)', bg: 'bg-orange-50 text-orange-800 border-orange-200' };
      default:
        return { label: 'Lixeira Cinza (Rejeito Não Reciclável)', bg: 'bg-slate-100 text-slate-800 border-slate-200' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Search */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{t.guideTitle}</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">{t.guideSubtitle}</p>
          </div>
        </div>

        {/* Search bar */}
        <div className="mt-6 relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchMaterial}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 font-medium"
          />
        </div>

        {/* Quick category filter tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'Todos os Materiais' },
            { id: 'recyclable', label: 'Recicláveis Secos' },
            { id: 'common', label: 'Rejeitos / Comum' },
            { id: 'organic', label: 'Orgânicos' },
            { id: 'electronic', label: 'Eletrônicos & Pilhas' },
            { id: 'special', label: 'Especiais / Ecopontos' },
            { id: 'bulky', label: 'Móveis & Volumosos' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Visual Banner of Recycling and Urban Eco Location */}
        <div className="mt-6 relative rounded-2xl overflow-hidden h-36 sm:h-44 border border-slate-200 shadow-xs">
          <img
            src={ecoRecyclingMapImg}
            alt="Coleta Seletiva Urbana e Descarte Correto"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent flex items-center p-5 sm:p-7">
            <div className="max-w-md text-white">
              <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider block mb-1">
                Educação Ambiental · Coleta Seletiva
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                Separe os materiais nas lixeiras identificadas por cor
              </h3>
              <p className="text-xs text-slate-200 mt-1 font-medium">
                Azul (Papel) · Vermelho (Plástico) · Verde (Vidro) · Amarelo (Metal) · Marrom (Orgânico)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => {
          const binBadge = getBinBadge(item.binColor);
          const itemName = item.name[lang] || item.name['pt-BR'];
          const instructions = item.instructions[lang] || item.instructions['pt-BR'];
          const alternatives = item.alternatives ? (item.alternatives[lang] || item.alternatives['pt-BR']) : null;

          return (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        item.canRecycle
                          ? 'bg-emerald-100 text-emerald-700'
                          : item.category === 'special' || item.category === 'electronic'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.canRecycle ? (
                        <Recycle className="w-5 h-5" />
                      ) : (
                        <Trash2 className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">
                        {itemName}
                      </h3>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {item.canRecycle ? t.canRecycleYes : t.canRecycleNo}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md border text-right max-w-[140px] truncate ${binBadge.bg}`}
                  >
                    {binBadge.label}
                  </span>
                </div>

                <div className="mt-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-700 leading-relaxed">
                  <strong className="block text-slate-900 font-bold mb-1">{t.howToPrepare}</strong>
                  <p>{instructions}</p>
                </div>

                {alternatives && (
                  <div className="mt-3 p-3.5 bg-amber-50/70 rounded-2xl border border-amber-200/80 text-xs text-amber-900 leading-relaxed">
                    <strong className="block text-amber-950 font-bold mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-700" />
                      <span>{t.alternativesLabel}</span>
                    </strong>
                    <p>{alternatives}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
          <HelpCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="font-bold text-slate-700">Nenhum material encontrado com este termo.</p>
          <p className="text-xs mt-1">Tente pesquisar por palavras como plástico, papel, vidro, óleo, pilhas ou lâmpadas.</p>
        </div>
      )}
    </div>
  );
};
