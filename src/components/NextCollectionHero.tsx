import React from 'react';
import {
  Calendar,
  Clock,
  Bell,
  AlertCircle,
  ExternalLink,
  Sparkles,
  Truck,
  Recycle,
  Trash2,
  Trees,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Info,
} from 'lucide-react';
import { NeighborhoodData, CityData, Language, CollectionScheduleItem, WasteType } from '../types';
import { translations } from '../i18n/translations';
import logoImg from '../assets/images/logo_lixo_no_dia_1791657039901.jpg';
import fundoEcoBannerImg from '../assets/images/fundo_eco_banner_1791657066433.jpg';
import ecoRecyclingMapImg from '../assets/images/eco_recycling_map_1791660680383.jpg';

interface NextCollectionHeroProps {
  city: CityData;
  neighborhood: NeighborhoodData | null;
  street: string;
  lang: Language;
  onOpenNotifications: () => void;
  onOpenReportMissed: () => void;
}

export const NextCollectionHero: React.FC<NextCollectionHeroProps> = ({
  city,
  neighborhood,
  street,
  lang,
  onOpenNotifications,
  onOpenReportMissed,
}) => {
  const t = translations[lang];

  // Real-time dynamic clock (must run before any early return to satisfy Rules of Hooks)
  const [liveNow, setLiveNow] = React.useState<Date>(() => new Date());
  React.useEffect(() => {
    const timer = setInterval(() => setLiveNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!neighborhood || !neighborhood.schedules || neighborhood.schedules.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 border border-amber-200">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{t.noDataTitle}</h3>
        <p className="text-slate-600 max-w-lg mx-auto text-sm leading-relaxed mb-6">
          {t.noDataDesc}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenReportMissed}
            className="w-full sm:w-auto rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
          >
            {t.noDataActionRegister}
          </button>
        </div>
      </div>
    );
  }

  const currentDayOfWeek = liveNow.getDay(); // 0 (Dom) .. 6 (Sab)

  const dayNamesPt = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const todayName = dayNamesPt[currentDayOfWeek];

  const formattedTodayDate = liveNow.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const liveTimeString = liveNow.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  // Calculate next occurrence for all schedules
  interface ScheduleOccurrence {
    schedule: CollectionScheduleItem;
    daysUntil: number;
    targetDayOfWeek: number;
    isToday: boolean;
  }

  const occurrences: ScheduleOccurrence[] = [];

  neighborhood.schedules.forEach((sch) => {
    sch.daysOfWeek.forEach((dayNum) => {
      let daysUntil = (dayNum - currentDayOfWeek + 7) % 7;
      // If it's today and current hour is past night (>22), bump to next week
      if (daysUntil === 0 && liveNow.getHours() >= 22) {
        daysUntil = 7;
      }
      occurrences.push({
        schedule: sch,
        daysUntil,
        targetDayOfWeek: dayNum,
        isToday: daysUntil === 0,
      });
    });
  });

  // Sort by smallest daysUntil
  occurrences.sort((a, b) => a.daysUntil - b.daysUntil);
  const nextItem = occurrences[0];

  // Today's schedules
  const todaySchedules = neighborhood.schedules.filter((s) =>
    s.daysOfWeek.includes(currentDayOfWeek)
  );
  const hasCollectionToday = todaySchedules.length > 0;

  // Separate common, recyclable, and others for full neighborhood dashboard
  const commonSchedule = neighborhood.schedules.find((s) => s.wasteType === 'common' || s.wasteType === 'organic');
  const recyclableSchedule = neighborhood.schedules.find((s) => s.wasteType === 'recyclable');
  const otherSchedules = neighborhood.schedules.filter(
    (s) => s.wasteType !== 'common' && s.wasteType !== 'organic' && s.wasteType !== 'recyclable'
  );

  const getWasteTypeLabel = (type: WasteType) => {
    switch (type) {
      case 'common':
        return 'Lixo Domiciliar (Comum / Orgânico)';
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

  const getDaysUntilText = (days: number, dayNum: number) => {
    if (days === 0) return 'Hoje (' + dayNamesPt[dayNum] + ')';
    if (days === 1) return 'Amanhã (' + dayNamesPt[dayNum] + ')';
    return `Em ${days} dias (${dayNamesPt[dayNum]})`;
  };

  // Structured helpline phone numbers to prevent awkward text wrapping and provide 1-tap call
  const helplineEntries: { label: string; number: string; cleanNumber: string; isFree?: boolean }[] = [];
  if (city.id === 'angra-dos-reis') {
    helplineEntries.push({
      label: 'Serviços Públicos & Coleta de Lixo',
      number: '(24) 3377-8300',
      cleanNumber: '2433778300',
    });
    helplineEntries.push({
      label: 'Ouvidoria Geral do Município',
      number: '0800 024 1560',
      cleanNumber: '08000241560',
      isFree: true,
    });
    if (neighborhood?.id === 'angra-banqueta' || neighborhood?.name?.toLowerCase().includes('banqueta')) {
      helplineEntries.push({
        label: 'Regional Cunhambebe / Banqueta',
        number: '(24) 3365-2747',
        cleanNumber: '2433652747',
      });
    }
  } else {
    const rawParts = (city.officialHelpline || '156')
      .split('/')
      .map((s) => s.trim())
      .filter(Boolean);
    const seenClean = new Set<string>();
    rawParts.forEach((p, idx) => {
      const clean = p.replace(/\D/g, '') || '156';
      if (seenClean.has(clean)) return;
      seenClean.add(clean);
      helplineEntries.push({
        label: idx === 0 ? 'Central de Atendimento' : 'Ouvidoria / Disque',
        number: p,
        cleanNumber: clean,
        isFree: p.includes('0800') || clean === '156',
      });
    });
  }

  const portalUrl = neighborhood?.officialPortalUrl || city.officialPortalUrl;
  const safePortalUrl =
    portalUrl && (portalUrl.startsWith('https://') || portalUrl.startsWith('http://'))
      ? portalUrl
      : 'https://www.angra.rj.gov.br';

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white shadow-xl border border-emerald-600/30">
      {/* Background Graphic Scrim */}
      <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none">
        <img
          src={fundoEcoBannerImg}
          alt="Eco city background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 p-5 sm:p-8 space-y-6">
        {/* Top Header Bar: Logo + Municipality / Neighborhood + Quick Notification Action */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/15">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden shadow-md border-2 border-emerald-400/40 shrink-0 bg-white p-0.5">
              <img
                src={logoImg}
                alt="Logo Lixo no Dia"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <span className="flex items-center gap-1 bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded-md border border-emerald-400/30">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  Programação Oficial
                </span>
                <span className="text-white/80">·</span>
                <span className="text-white font-semibold">{city.name} - {city.state}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                  {neighborhood.name} {street ? `· ${street}` : ''}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('location-selector-section');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      el.classList.add('ring-4', 'ring-emerald-400');
                      setTimeout(() => el.classList.remove('ring-4', 'ring-emerald-400'), 1500);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-500 text-white font-bold text-xs shadow-xs border border-emerald-400/40 transition-all cursor-pointer active:scale-95"
                  title="Alterar bairro ou rua"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-200" />
                  <span>Trocar Bairro</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <p className="text-xs sm:text-sm text-emerald-100/90 font-medium">
                  {formattedTodayDate} ({todayName})
                </p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-mono font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  {liveTimeString}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenNotifications}
              className="flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2.5 text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              <Bell className="w-4 h-4 text-slate-950" />
              <span>Receber Lembretes</span>
            </button>
          </div>
        </div>

        {/* Main Content: Left Column (Status & Schedules) + Right Column (Visual Location & Recycling Showcase) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* LEFT COLUMN: Highly Informative Municipal Status (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            {/* Primary Status Banner: HOJE É DIA DE COLETA (Vermelho) or SEM COLETA HOJE (Verde) */}
            <div className={`rounded-2xl p-5 sm:p-6 border-2 shadow-lg transition-all ${
              hasCollectionToday
                ? 'bg-gradient-to-r from-red-600 via-red-700 to-red-800 border-red-400 text-white shadow-red-950/20'
                : 'bg-white text-slate-900 border-emerald-400 shadow-emerald-950/5'
            }`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide shadow-xs ${
                    hasCollectionToday
                      ? 'bg-white text-red-700'
                      : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                  }`}>
                    {hasCollectionToday ? (
                      <>
                        <Truck className="w-3.5 h-3.5 text-red-600" />
                        <span>🔴 DIA DO LIXO HOJE</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>🟢 SEM LIXO HOJE (RUA LIMPA)</span>
                      </>
                    )}
                  </span>
                </div>
                <div className={`flex items-center gap-1.5 text-xs font-semibold ${
                  hasCollectionToday ? 'text-red-100' : 'text-emerald-700'
                }`}>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Escala Oficial</span>
                </div>
              </div>

              {/* Big Day Display */}
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className={`text-2xl sm:text-3xl md:text-4xl font-black tracking-tight ${
                  hasCollectionToday ? 'text-white' : 'text-slate-900'
                }`}>
                  {hasCollectionToday ? `Hoje (${todayName}) · DIA DO LIXO` : `Hoje (${todayName}) · Sem Lixo`}
                </span>
              </div>

              {!hasCollectionToday && nextItem && (
                <div className="mt-2 text-sm font-bold text-emerald-800 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Próxima Coleta: <strong>{getDaysUntilText(nextItem.daysUntil, nextItem.targetDayOfWeek)}</strong></span>
                </div>
              )}

              {/* Today's active service or closest upcoming service */}
              <div className="mt-4 space-y-2">
                {(hasCollectionToday ? todaySchedules : nextItem ? [nextItem.schedule] : []).map((sch) => (
                  <div
                    key={sch.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                      hasCollectionToday
                        ? 'bg-white/15 border-white/25 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        hasCollectionToday ? 'bg-white text-red-700' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {sch.wasteType === 'recyclable' ? (
                          <Recycle className="w-5 h-5 text-emerald-600" />
                        ) : sch.wasteType === 'bulky' || sch.wasteType === 'rubble' ? (
                          <Truck className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Trash2 className={`w-5 h-5 ${hasCollectionToday ? 'text-red-600' : 'text-emerald-700'}`} />
                        )}
                      </div>
                      <div>
                        <h4 className={`text-sm sm:text-base font-bold ${
                          hasCollectionToday ? 'text-white' : 'text-slate-900'
                        }`}>
                          {getWasteTypeLabel(sch.wasteType)}
                        </h4>
                        <p className={`text-xs mt-0.5 font-medium flex items-center gap-1 ${
                          hasCollectionToday ? 'text-red-100' : 'text-slate-600'
                        }`}>
                          <Clock className="w-3.5 h-3.5" />
                          <span>{sch.timeWindow || sch.frequencyDescription}</span>
                        </p>
                      </div>
                    </div>

                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md shrink-0 uppercase tracking-wide ${
                      hasCollectionToday
                        ? 'bg-white text-red-700'
                        : 'bg-emerald-600 text-white'
                    }`}>
                      {sch.shift === 'night' ? 'Noturno' : sch.shift === 'morning' ? 'Manhã' : 'Tarde'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Service guidance notes */}
              {((hasCollectionToday ? todaySchedules[0] : nextItem?.schedule)?.notes) && (
                <div className={`mt-3 p-2.5 rounded-xl text-xs flex items-start gap-2 ${
                  hasCollectionToday
                    ? 'bg-black/20 border border-white/25 text-white'
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}>
                  <Info className={`w-4 h-4 shrink-0 mt-0.5 ${hasCollectionToday ? 'text-amber-300' : 'text-amber-600'}`} />
                  <p className="leading-relaxed">
                    <strong>Instrução:</strong> {(hasCollectionToday ? todaySchedules[0] : nextItem?.schedule)?.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Essential Weekly Services Grid: Lixo Domiciliar & Coleta Seletiva */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Card Lixo Domiciliar */}
              {commonSchedule && (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                        <Trash2 className="w-4 h-4 text-emerald-400" />
                        Lixo Domiciliar
                      </span>
                      <span className="text-[10px] font-semibold bg-white/15 text-white px-2 py-0.5 rounded">
                        Regular
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white leading-snug">
                      {commonSchedule.frequencyDescription}
                    </p>
                    <p className="text-xs text-emerald-200 mt-1 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-emerald-300" />
                      <span>{commonSchedule.timeWindow || 'Noturno habitual'}</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Card Coleta Seletiva */}
              {recyclableSchedule && (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-teal-300 uppercase tracking-wider">
                        <Recycle className="w-4 h-4 text-teal-300" />
                        Coleta Seletiva
                      </span>
                      <span className="text-[10px] font-bold bg-teal-500/30 text-teal-200 px-2 py-0.5 rounded border border-teal-400/30">
                        Reciclagem
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white leading-snug">
                      {recyclableSchedule.frequencyDescription}
                    </p>
                    <p className="text-xs text-teal-200 mt-1 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-teal-300" />
                      <span>{recyclableSchedule.timeWindow || 'Diurno habitual'}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Official Provider and Audit Stamp */}
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-200/80">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Órgão Responsável: <strong className="text-white">{city.officialProviderName}</strong></span>
              </span>
              <span>Auditoria: <strong className="text-white">{neighborhood.lastAuditDate}</strong></span>
            </div>
          </div>

          {/* RIGHT COLUMN: Beautiful Location & Recycling Showcase Image + Municipal Hotline (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Dedicated Visual Showcase Card (Location & Recycled Waste) */}
            <div className="rounded-2xl overflow-hidden border border-emerald-500/30 bg-slate-900 shadow-lg flex flex-col">
              {/* 3D High-Fidelity Eco Image */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
                <img
                  src={ecoRecyclingMapImg}
                  alt={`Mapeamento e Coleta Seletiva em ${neighborhood.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Overlaid Badges on Image */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-lg border border-emerald-400/30 shadow-md">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{neighborhood.name}</span>
                  </span>
                  <span className="bg-emerald-600/90 backdrop-blur-md text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-md uppercase">
                    Rotas 100% Mapeadas
                  </span>
                </div>

                {/* Bottom title on image */}
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-sm font-extrabold text-white leading-tight flex items-center gap-1.5 drop-shadow-md">
                    <Recycle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Ecopontos e Coleta Seletiva Georreferenciados</span>
                  </p>
                  <p className="text-xs text-emerald-200 mt-0.5 drop-shadow">
                    Separação correta de plásticos, papéis, vidros e metais
                  </p>
                </div>
              </div>

              {/* Informative strip below image */}
              <div className="p-3.5 bg-emerald-950/90 backdrop-blur-md border-t border-white/10 text-xs space-y-2">
                <div className="flex items-center justify-between text-emerald-100">
                  <span className="font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Caminhão de coleta com rastreamento por setor</span>
                  </span>
                  <span className="text-emerald-400 font-bold">Ativo</span>
                </div>
                <p className="text-[11px] text-emerald-200/80 leading-relaxed">
                  Deposite o lixo ensacado no horário determinado para evitar acúmulo nas vias e manter seu bairro limpo e seguro.
                </p>
              </div>
            </div>

            {/* Official Municipal Helpline & City Hall Portal */}
            <div className="bg-slate-950/95 rounded-2xl p-4 sm:p-5 border border-emerald-500/40 shadow-xl space-y-3.5">
              {/* Header */}
              <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <span className="font-extrabold text-white text-xs uppercase tracking-wider">
                    Central de Atendimento ao Cidadão
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30">
                  Prefeitura Oficial
                </span>
              </div>

              {/* Clean Individual Phone Rows - No awkward wrapping */}
              <div className="space-y-2">
                {helplineEntries.map((entry, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 sm:p-3 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:bg-white/10 transition-colors flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] text-emerald-300/90 font-semibold block truncate">
                        {entry.label}
                      </span>
                      <span className="text-sm sm:text-base font-black text-white font-mono tracking-wide whitespace-nowrap">
                        {entry.number}
                      </span>
                    </div>

                    <a
                      href={`tel:${entry.cleanNumber}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-transform active:scale-95 shrink-0 shadow-xs"
                      title={`Ligar para ${entry.number}`}
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{entry.isFree ? '0800 Grátis' : 'Ligar'}</span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Official City Portal Button */}
              <a
                href={safePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-slate-100 text-slate-950 text-xs sm:text-sm font-black rounded-xl shadow-md transition-all active:scale-98"
              >
                <span>Acessar Portal Oficial da Prefeitura</span>
                <ExternalLink className="w-4 h-4 text-slate-800" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
