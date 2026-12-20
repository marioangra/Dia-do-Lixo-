import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Filter,
  Info,
  Recycle,
  Trash2,
  Trees,
  Truck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  MapPin,
  ShieldCheck,
  Radio,
  CalendarDays,
  Check,
  XCircle,
} from 'lucide-react';
import { NeighborhoodData, Language, WasteType, ServiceAlert } from '../types';
import { translations } from '../i18n/translations';

interface SmartCalendarProps {
  neighborhood: NeighborhoodData | null;
  alerts: ServiceAlert[];
  lang: Language;
}

export const SmartCalendar: React.FC<SmartCalendarProps> = ({
  neighborhood,
  alerts,
  lang,
}) => {
  const t = translations[lang];
  const [selectedWasteFilter, setSelectedWasteFilter] = useState<string>('all');
  const [calendarViewMode, setCalendarViewMode] = useState<'weekly' | 'monthly'>('weekly');

  // Real-time ticking clock
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!neighborhood || !neighborhood.schedules) {
    return null;
  }

  const daysOfWeek = [
    { num: 0, name: t.sunday, short: 'DOM', fullName: 'Domingo' },
    { num: 1, name: t.monday, short: 'SEG', fullName: 'Segunda-feira' },
    { num: 2, name: t.tuesday, short: 'TER', fullName: 'Terça-feira' },
    { num: 3, name: t.wednesday, short: 'QUA', fullName: 'Quarta-feira' },
    { num: 4, name: t.thursday, short: 'QUI', fullName: 'Quinta-feira' },
    { num: 5, name: t.friday, short: 'SEX', fullName: 'Sexta-feira' },
    { num: 6, name: t.saturday, short: 'SÁB', fullName: 'Sábado' },
  ];

  const todayNum = now.getDay();
  const timeString = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateFormatted = now.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

  const getWasteTypeLabel = (type: WasteType) => {
    switch (type) {
      case 'common':
        return 'Lixo Comum (Domiciliar)';
      case 'recyclable':
        return 'Coleta Seletiva (Recicláveis)';
      case 'organic':
        return 'Resíduos Orgânicos';
      case 'rubble':
        return 'Entulho & Restos de Obra';
      case 'bulky':
        return 'Cata-Treco (Móveis & Volumosos)';
      case 'electronic':
        return 'Lixo Eletrônico & Baterias';
      default:
        return 'Coleta Especial';
    }
  };

  const getWasteIcon = (type: WasteType) => {
    switch (type) {
      case 'recyclable':
        return <Recycle className="w-4 h-4 text-emerald-600" />;
      case 'organic':
        return <Trees className="w-4 h-4 text-emerald-700" />;
      case 'bulky':
      case 'rubble':
        return <Truck className="w-4 h-4 text-blue-600" />;
      default:
        return <Trash2 className="w-4 h-4 text-red-600" />;
    }
  };

  // Filter schedules based on user choice
  const visibleSchedules = neighborhood.schedules.filter(
    (s) => selectedWasteFilter === 'all' || s.wasteType === selectedWasteFilter
  );

  // Active collection days for this neighborhood
  const collectionDays = daysOfWeek.filter((day) =>
    visibleSchedules.some((s) => s.daysOfWeek.includes(day.num))
  );

  // Non-collection days
  const nonCollectionDays = daysOfWeek.filter(
    (day) => !visibleSchedules.some((s) => s.daysOfWeek.includes(day.num))
  );

  const hasCollectionToday = visibleSchedules.some((s) => s.daysOfWeek.includes(todayNum));

  // Find next collection day name
  const nextOccurrences = daysOfWeek
    .filter((d) => visibleSchedules.some((s) => s.daysOfWeek.includes(d.num)))
    .map((d) => ({
      day: d,
      daysAway: (d.num - todayNum + 7) % 7 === 0 ? 7 : (d.num - todayNum + 7) % 7,
    }))
    .sort((a, b) => a.daysAway - b.daysAway);
  const nextDay = nextOccurrences[0]?.day;

  const formatDayList = (days: typeof daysOfWeek) => {
    const names = days.map((d) => d.fullName.replace('-feira', ''));
    if (names.length === 0) return 'Nenhum dia';
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} e ${names[1]}`;
    return `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`;
  };

  const collectionDaysText = formatDayList(collectionDays);
  const nonCollectionDaysText = formatDayList(nonCollectionDays);
  const shortNeighborhoodName = neighborhood.name.split('(')[0].trim();

  // Active municipal alerts
  const activeAlerts = alerts.filter(
    (a) => a.active && a.cityId === neighborhood.cityId
  );

  // Generate days for Current Month
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const monthName = now.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-sm">
      {/* Real-time Live Status Bar */}
      <div className="mb-6 p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3.5 w-3.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                TEMPO REAL ATUALIZADO
              </span>
              <span className="text-slate-400 text-xs">·</span>
              <span className="text-xs font-semibold text-slate-300">
                Escala Oficial da Prefeitura
              </span>
            </div>
            <div className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2 mt-0.5">
              <span>{daysOfWeek[todayNum]?.fullName}, {dateFormatted}</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-300 text-xs font-mono font-bold border border-slate-700">
                {timeString}
              </span>
            </div>
          </div>
        </div>

        {/* Real-time Indicator: Red if Today has Trash, Green if Clean */}
        <div className="flex items-center">
          {hasCollectionToday ? (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-600/90 border border-red-400 text-white text-xs font-extrabold shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
              <span>🔴 HOJE É DIA DO LIXO! (Coloque sacos na calçada)</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-600/90 border border-emerald-400 text-white text-xs font-extrabold shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-100" />
              <span>🟢 HOJE NÃO TEM LIXO (Rua Limpa) · Próximo: {nextDay?.fullName || 'Em breve'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Header and Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-xs">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Calendário Oficial do Lixo
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-red-100 text-red-800 border border-red-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-700" />
                  {shortNeighborhoodName} Atualizado
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium mt-0.5">
                Escala oficial para o bairro <strong className="text-slate-900 font-bold">{neighborhood.name}</strong>.{' '}
                {collectionDays.length > 0 ? (
                  <>
                    Coleta nos dias: <strong>{collectionDaysText}</strong>.
                    {nonCollectionDays.length > 0 && (
                      <> Sem coleta: <strong>{nonCollectionDaysText}</strong>.</>
                    )}
                  </>
                ) : (
                  <>Nenhum dia de coleta encontrado para este filtro.</>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Filters and View Switcher */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Mode Toggle */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-300 text-xs font-bold">
            <button
              type="button"
              onClick={() => setCalendarViewMode('weekly')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                calendarViewMode === 'weekly'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Visão Semanal
            </button>
            <button
              type="button"
              onClick={() => setCalendarViewMode('monthly')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                calendarViewMode === 'monthly'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mês Completo ({monthName.split(' ')[0]})
            </button>
          </div>

          <div className="flex items-center bg-slate-100 border border-slate-300 rounded-xl px-3 py-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-600 mr-2" />
            <span className="text-slate-600 mr-1.5 font-medium">Filtrar:</span>
            <select
              value={selectedWasteFilter}
              onChange={(e) => setSelectedWasteFilter(e.target.value)}
              className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer"
            >
              <option value="all">Todos os Tipos de Lixo</option>
              <option value="common">Lixo Comum (Domiciliar)</option>
              <option value="recyclable">Recicláveis (Coleta Seletiva)</option>
              <option value="organic">Orgânicos</option>
              <option value="bulky">Móveis & Cata-Treco</option>
              <option value="rubble">Entulho</option>
              <option value="electronic">Lixo Eletrônico</option>
              <option value="special">Coleta Especial</option>
            </select>
          </div>
        </div>
      </div>

      {/* Visual Color Legend requested by user */}
      <div className="my-5 p-4 rounded-2xl bg-gradient-to-r from-red-50 via-slate-50 to-emerald-50 border border-slate-300 shadow-2xs">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-2.5 flex items-center gap-2">
          <span>Legenda Obrigatória de Identificação:</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {/* RED LEGEND */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-red-600 text-white font-bold shadow-xs border border-red-700">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-black uppercase tracking-wide">
                🟥 QUADRADO VERMELHO = DIA DO LIXO
              </div>
              <div className="text-[11px] font-semibold text-red-100 mt-0.5">
                Atenção ao descarte! O caminhão passa na sua rua. Coloque os sacos de lixo na lixeira.
              </div>
            </div>
          </div>

          {/* GREEN LEGEND */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-600 text-white font-bold shadow-xs border border-emerald-700">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-black uppercase tracking-wide">
                🟩 QUADRADO VERDE = SEM LIXO
              </div>
              <div className="text-[11px] font-semibold text-emerald-100 mt-0.5">
                Rua limpa! Não há coleta nestes dias{nonCollectionDays.length > 0 ? ` (${nonCollectionDaysText})` : ''}. Evite colocar lixo na calçada.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WEEKLY VIEW: High-Contrast 7 Squares Strip */}
      {calendarViewMode === 'weekly' ? (
        <div className="my-6 p-4 sm:p-6 rounded-2xl bg-slate-100 border-2 border-slate-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></span>
              <span className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Visualização Semanal dos Dias do Lixo (Bairro {neighborhood.name})
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <span className="px-2.5 py-1 rounded-md bg-red-600 text-white">
                {collectionDays.length} Dias Vermelhos (Com Lixo)
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white">
                {7 - collectionDays.length} Dias Verdes (Sem Lixo)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-3">
            {daysOfWeek.map((day) => {
              const hasCol = visibleSchedules.some((s) => s.daysOfWeek.includes(day.num));
              const isToday = day.num === todayNum;

              // DAY WITH TRASH: RED SQUARE
              if (hasCol) {
                return (
                  <div
                    key={day.num}
                    className={`relative p-2.5 sm:p-4 rounded-2xl border-3 text-center transition-all duration-200 shadow-md transform hover:-translate-y-1 ${
                      isToday
                        ? 'bg-red-700 border-amber-400 ring-4 ring-amber-400/70 text-white shadow-xl'
                        : 'bg-red-600 border-red-700 text-white hover:bg-red-700'
                    }`}
                  >
                    {isToday && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 rounded-full shadow-md tracking-wider border border-amber-300">
                        HOJE
                      </span>
                    )}

                    <span className="block text-xs sm:text-sm font-black uppercase tracking-wider">
                      {day.short}
                    </span>

                    <div className="my-1.5 sm:my-2 flex items-center justify-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/20 flex items-center justify-center">
                        <Truck className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    <span className="block text-[11px] sm:text-xs font-black uppercase tracking-tight bg-white text-red-700 px-1.5 py-0.5 rounded-md shadow-2xs">
                      DIA DO LIXO
                    </span>

                    <span className="block text-[9px] sm:text-[10px] font-bold text-red-100 mt-1 leading-tight">
                      Caminhão Passa
                    </span>
                  </div>
                );
              }

              // DAY WITHOUT TRASH: GREEN SQUARE
              return (
                <div
                  key={day.num}
                  className={`relative p-2.5 sm:p-4 rounded-2xl border-2 text-center transition-all duration-200 shadow-xs hover:shadow-sm ${
                    isToday
                      ? 'bg-emerald-700 border-amber-400 ring-4 ring-amber-400/70 text-white shadow-lg'
                      : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-700'
                  }`}
                >
                  {isToday && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 rounded-full shadow-md tracking-wider border border-amber-300">
                      HOJE
                    </span>
                  )}

                  <span className="block text-xs sm:text-sm font-black uppercase tracking-wider">
                    {day.short}
                  </span>

                  <div className="my-1.5 sm:my-2 flex items-center justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <span className="block text-[11px] sm:text-xs font-black uppercase tracking-tight bg-white text-emerald-800 px-1.5 py-0.5 rounded-md shadow-2xs">
                    SEM LIXO
                  </span>

                  <span className="block text-[9px] sm:text-[10px] font-bold text-emerald-100 mt-1 leading-tight">
                    Rua Limpa
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* MONTHLY VIEW: Full 30-day Month Grid with Red (Dia do Lixo) & Green (Sem Lixo) */
        <div className="my-6 p-4 sm:p-6 rounded-2xl bg-slate-100 border-2 border-slate-300">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-slate-800" />
              <h3 className="text-sm sm:text-base font-black text-slate-900 uppercase">
                Calendário Mensal Completo — {monthName}
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-600">
              Vermelho = Coleta Oficial · Verde = Sem Coleta
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center mb-2">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
              <div key={d} className="text-xs font-black text-slate-700 uppercase py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {/* Blank offset days */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`blank-${i}`} className="p-2 rounded-xl bg-white/40 border border-slate-200 opacity-30"></div>
            ))}

            {/* Days of month */}
            {Array.from({ length: totalDaysInMonth }).map((_, idx) => {
              const dayOfMonth = idx + 1;
              const dateObj = new Date(currentYear, currentMonth, dayOfMonth);
              const dayOfWeekNum = dateObj.getDay();
              const hasCol = visibleSchedules.some((s) => s.daysOfWeek.includes(dayOfWeekNum));
              const isToday =
                now.getDate() === dayOfMonth &&
                now.getMonth() === currentMonth &&
                now.getFullYear() === currentYear;

              if (hasCol) {
                return (
                  <div
                    key={dayOfMonth}
                    className={`p-1.5 sm:p-2.5 rounded-xl border-2 text-center transition-all ${
                      isToday
                        ? 'bg-red-700 border-amber-400 ring-2 ring-amber-400 text-white font-black'
                        : 'bg-red-600 border-red-700 text-white'
                    }`}
                  >
                    <span className="block text-xs sm:text-sm font-black">{dayOfMonth}</span>
                    <span className="block text-[8px] sm:text-[9px] font-black uppercase mt-0.5 bg-white text-red-700 rounded px-1">
                      LIXO
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={dayOfMonth}
                  className={`p-1.5 sm:p-2.5 rounded-xl border-2 text-center transition-all ${
                    isToday
                      ? 'bg-emerald-700 border-amber-400 ring-2 ring-amber-400 text-white font-black'
                      : 'bg-emerald-600 border-emerald-700 text-white'
                  }`}
                >
                  <span className="block text-xs sm:text-sm font-black">{dayOfMonth}</span>
                  <span className="block text-[8px] sm:text-[9px] font-black uppercase mt-0.5 bg-white text-emerald-800 rounded px-1">
                    LIMPO
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Alerts if any */}
      {activeAlerts.length > 0 && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm">
            <h4 className="font-extrabold text-slate-900">{activeAlerts[0].title}</h4>
            <p className="mt-0.5 text-amber-900 font-medium leading-relaxed">{activeAlerts[0].message}</p>
          </div>
        </div>
      )}

      {/* Detailed Cards: Red Cards for Collection Days & Clear Notice for Non-Collection Days */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-600"></span>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Escala Detalhada dos Dias do Lixo (Caminhão na Rua)
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-600">
            Fonte: {visibleSchedules[0]?.sourceName || 'Prefeitura Municipal'}
          </span>
        </div>

        {collectionDays.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-sm font-bold text-slate-800">
              Nenhuma coleta encontrada para o filtro selecionado.
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Altere o filtro acima para ver todos os tipos de coleta programada.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {collectionDays.map((day) => {
              const isToday = day.num === todayNum;
              const isTomorrow = day.num === (todayNum + 1) % 7;
              const daySchedules = visibleSchedules.filter((s) =>
                s.daysOfWeek.includes(day.num)
              );

              return (
                <div
                  key={day.num}
                  className={`rounded-2xl border-2 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between bg-white ${
                    isToday
                      ? 'border-red-600 ring-2 ring-red-500/30'
                      : 'border-red-500 hover:border-red-600'
                  }`}
                >
                  {/* Top Header - RED / VERMELHO */}
                  <div
                    className={`p-4 flex items-center justify-between text-white ${
                      isToday
                        ? 'bg-gradient-to-r from-red-700 via-red-600 to-red-700'
                        : 'bg-gradient-to-r from-red-600 to-red-700'
                    }`}
                  >
                    <div>
                      <span className="text-lg font-black text-white block leading-tight tracking-tight">
                        {day.fullName}
                      </span>
                      <span className="text-xs text-red-100 flex items-center gap-1.5 mt-1 font-bold">
                        <Truck className="w-4 h-4 text-amber-300" />
                        <span>🚨 DIA DO LIXO CONFIRMADO</span>
                      </span>
                    </div>

                    {isToday ? (
                      <span className="text-xs font-black uppercase bg-amber-400 text-slate-950 px-3 py-1 rounded-lg shadow-sm tracking-wide">
                        HOJE
                      </span>
                    ) : isTomorrow ? (
                      <span className="text-xs font-bold uppercase bg-white/20 text-white px-2.5 py-1 rounded-lg backdrop-blur-xs">
                        AMANHÃ
                      </span>
                    ) : (
                      <span className="text-xs font-bold uppercase bg-white/15 text-red-100 px-2 py-0.5 rounded-md">
                        PROGRAMADA
                      </span>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      {daySchedules.map((sch) => {
                        const isRecyclable = sch.wasteType === 'recyclable';
                        const isBulky = sch.wasteType === 'bulky';

                        return (
                          <div
                            key={sch.id}
                            className={`p-3.5 rounded-xl border transition-all ${
                              isRecyclable
                                ? 'bg-emerald-50/80 border-emerald-300'
                                : isBulky
                                ? 'bg-blue-50/80 border-blue-300'
                                : 'bg-red-50/50 border-red-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <div className="flex items-center gap-2">
                                <div className="p-1 rounded-md bg-white border border-slate-200 shadow-2xs">
                                  {getWasteIcon(sch.wasteType)}
                                </div>
                                <span className="font-extrabold text-sm text-slate-900">
                                  {getWasteTypeLabel(sch.wasteType)}
                                </span>
                              </div>

                              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white border border-slate-300 text-slate-800 shadow-2xs">
                                {sch.shift === 'night' ? 'Noturno' : sch.shift === 'morning' ? 'Diurno' : 'Tarde'}
                              </span>
                            </div>

                            <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                              {sch.frequencyDescription}
                            </p>

                            {sch.timeWindow && (
                              <div className="mt-2.5 pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                                <div className="flex items-center gap-1.5 text-slate-900 font-extrabold">
                                  <Clock className="w-3.5 h-3.5 text-red-600" />
                                  <span>Horário: {sch.timeWindow}</span>
                                </div>
                                <span className="text-[11px] text-slate-600 font-medium">
                                  Colocar sacos antes
                                </span>
                              </div>
                            )}

                            {sch.notes && (
                              <p className="text-[11px] text-slate-600 mt-2 font-medium bg-white/70 p-2 rounded-lg border border-slate-200">
                                {sch.notes}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Card Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-semibold flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-red-600" />
                        Passagem oficial na sua rua
                      </span>
                      <span className="font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded-md border border-red-200">
                        {daySchedules.length} {daySchedules.length === 1 ? 'coleta' : 'coletas'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Non-Collection Days Alert (Dynamic per neighborhood and filter) */}
      {nonCollectionDays.length > 0 && (
        <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-black text-sm text-emerald-950 uppercase">
                🟩 Dias Verdes sem Coleta em {shortNeighborhoodName}: {nonCollectionDaysText}
              </h4>
              <p className="text-xs text-emerald-900 font-medium mt-0.5 leading-relaxed">
                {collectionDays.length > 0 ? (
                  <>
                    Nestes dias não há coleta programada em <strong>{neighborhood.name}</strong> para o filtro selecionado. Mantenha as calçadas limpas e coloque o lixo para fora apenas em: <strong>{collectionDaysText}</strong>.
                  </>
                ) : (
                  <>Não há dias de coleta programados para este filtro em <strong>{neighborhood.name}</strong>.</>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 bg-white px-3 py-1.5 rounded-xl border border-emerald-300 text-emerald-800 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Bairro Limpo & Organizado</span>
          </div>
        </div>
      )}

      {/* Civic Information Footer */}
      <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-emerald-700 shrink-0" />
          <span className="font-medium text-slate-700">
            {t.holidayAlert}
          </span>
        </div>
        <div className="font-semibold text-slate-700">
          Última auditoria municipal em tempo real: <strong className="text-slate-900">{neighborhood.lastAuditDate}</strong>
        </div>
      </div>
    </div>
  );
};
