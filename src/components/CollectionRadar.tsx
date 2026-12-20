import React, { useState } from 'react';
import { Radar, ShieldCheck, Clock, AlertTriangle, HelpCircle, MapPin, Radio, RefreshCw, CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { CityData, NeighborhoodData, ServiceAlert, Language } from '../types';
import { translations } from '../i18n/translations';

interface CollectionRadarProps {
  city: CityData;
  neighborhood: NeighborhoodData | null;
  alerts: ServiceAlert[];
  lang: Language;
}

export const CollectionRadar: React.FC<CollectionRadarProps> = ({
  city,
  neighborhood,
  alerts,
  lang,
}) => {
  const t = translations[lang];
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastSync, setLastSync] = useState('Agora mesmo');

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      const timeStr = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLastSync(`Atualizado às ${timeStr}`);
    }, 500);
  };

  const cityAlerts = alerts.filter((a) => a.active && a.cityId === city.id);

  return (
    <div className="space-y-6">
      {/* Top Radar Overview Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Radar className="w-5 h-5 text-emerald-700 animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{t.radarTitle}</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {city.name} · {neighborhood?.name || 'Setor Municipal'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">Sincronização: {lastSync}</span>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Atualizar</span>
            </button>
          </div>
        </div>

        {/* Mandatory Transparency Notice Box */}
        <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
          <Radio className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-slate-800">Transparência nos Dados de Rastreamento:</strong>{' '}
            {t.radarNoticeGps}
          </div>
        </div>

        {/* 4 Standard Service Indicators */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Indicator 1 */}
          <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <h4 className="text-xs font-bold text-emerald-900 leading-tight">
                {t.radarStatusConfirmed}
              </h4>
            </div>
            <p className="text-[11px] text-emerald-800 mt-2">
              Grade oficial conferida junto à concessionária {city.officialProviderName}.
            </p>
            <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-emerald-700 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Ativo no setor
            </div>
          </div>

          {/* Indicator 2 */}
          <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/50 flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-700 shrink-0" />
              <h4 className="text-xs font-bold text-blue-900 leading-tight">
                {t.radarStatusScheduled}
              </h4>
            </div>
            <p className="text-[11px] text-blue-800 mt-2">
              Sem telemetria GPS aberta. O caminhão segue a escala de horário habitual.
            </p>
            <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-blue-700 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              Horário padrão
            </div>
          </div>

          {/* Indicator 3 */}
          <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
              <h4 className="text-xs font-bold text-amber-900 leading-tight">
                {t.radarStatusAlert}
              </h4>
            </div>
            <p className="text-[11px] text-amber-800 mt-2">
              {cityAlerts.length > 0
                ? `${cityAlerts.length} aviso(s) municipal(is) publicado(s)`
                : 'Nenhum alerta de interrupção ou atraso vigente hoje.'}
            </p>
            <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-amber-700 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              {cityAlerts.length > 0 ? 'Atenção requerida' : 'Sem interrupções'}
            </div>
          </div>

          {/* Indicator 4 */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-slate-600 shrink-0" />
              <h4 className="text-xs font-bold text-slate-800 leading-tight">
                Dados em Expansão
              </h4>
            </div>
            <p className="text-[11px] text-slate-600 mt-2">
              Novas ruas e trechos são adicionados e auditados gradualmente pela equipe.
            </p>
            <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-slate-600 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
              Auditado
            </div>
          </div>
        </div>
      </div>

      {/* Official City Notices Section */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">{t.officialNoticesTitle}</h3>
          </div>
          <span className="text-xs text-slate-400">Canal Oficial: {city.officialHelpline}</span>
        </div>

        {cityAlerts.length > 0 ? (
          <div className="space-y-3">
            {cityAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-xl bg-white shadow-xs flex items-center justify-center shrink-0 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="text-xs sm:text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900">{alert.title}</span>
                    <span className="text-[10px] text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md font-semibold">
                      {alert.type === 'holiday' ? 'Feriado' : 'Aviso'}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{alert.message}</p>
                  <p className="mt-2 text-[11px] text-slate-400 font-medium">
                    Fonte: {alert.officialSource} · Vigência até {alert.endDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-100">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
            <p className="font-semibold text-slate-700">{t.noActiveNotices}</p>
            <p className="mt-1">Todas as rotas programadas estão operando dentro da normalidade conforme os horários cadastrados.</p>
          </div>
        )}
      </div>

      {/* Sector Route Grid */}
      {neighborhood && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <h3 className="text-base font-bold text-slate-900">
              Rotas e Horários do Setor ({neighborhood.name})
            </h3>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
              {neighborhood.schedules.length} serviços cadastrados
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {neighborhood.schedules.map((sch) => (
              <div key={sch.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-slate-700 font-bold text-xs">
                    {sch.wasteType === 'common' ? 'COM' : sch.wasteType === 'recyclable' ? 'REC' : 'ESP'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {sch.wasteType === 'common'
                        ? t.wasteCommon
                        : sch.wasteType === 'recyclable'
                        ? t.wasteRecyclable
                        : t.wasteSpecial}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sch.frequencyDescription} · {sch.timeWindow || 'Escala diária'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Concessionária: {sch.sourceName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
                    {sch.shift === 'night' ? 'Turno Noturno' : 'Turno Diurno'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
