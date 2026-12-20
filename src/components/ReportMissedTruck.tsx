import React from 'react';
import { Phone, ExternalLink, AlertTriangle, Building2, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { CityData, NeighborhoodData, MissedCollectionReport, Language } from '../types';
import { translations } from '../i18n/translations';

interface ReportMissedTruckProps {
  city: CityData;
  neighborhood: NeighborhoodData | null;
  reports?: MissedCollectionReport[];
  onAddReport?: (report: MissedCollectionReport) => void;
  onConfirmReport?: (reportId: string) => void;
  lang: Language;
}

export const ReportMissedTruck: React.FC<ReportMissedTruckProps> = ({
  city,
  neighborhood,
  lang,
}) => {
  const t = translations[lang];

  // Parse phone numbers cleanly for tel: links
  const phoneList: { label: string; number: string; clean: string }[] = [];

  if (city.id === 'angra-dos-reis') {
    phoneList.push({
      label: 'Subsecretaria de Serviços Públicos (Geral)',
      number: '(24) 3377-8300',
      clean: '2433778300',
    });
    phoneList.push({
      label: 'Ouvidoria Geral / Ligação Gratuita',
      number: '0800 024 1560',
      clean: '08000241560',
    });
    if (neighborhood?.id === 'angra-banqueta' || neighborhood?.name.toLowerCase().includes('banqueta')) {
      phoneList.push({
        label: 'Regional Cunhambebe / Banqueta',
        number: '(24) 3365-2747',
        clean: '2433652747',
      });
    }
  } else {
    const rawParts = [city.officialHelpline, neighborhood?.officialHelpline]
      .filter(Boolean)
      .flatMap((v) => String(v).split('/'))
      .map((s) => s.trim())
      .filter(Boolean);

    const seen = new Set<string>();
    rawParts.forEach((p, idx) => {
      const clean = p.replace(/\D/g, '') || '156';
      if (seen.has(clean)) return;
      seen.add(clean);
      phoneList.push({
        label: idx === 0 ? 'Central de Atendimento e Ouvidoria' : 'Canal Municipal Adicional',
        number: p,
        clean,
      });
    });

    if (!seen.has('156')) {
      phoneList.push({
        label: 'Disque 156 (Atendimento ao Cidadão)',
        number: '156',
        clean: '156',
      });
    }
  }

  const rawPortal = neighborhood?.officialPortalUrl || city.officialPortalUrl || 'https://www.angra.rj.gov.br';
  const websiteUrl =
    rawPortal.startsWith('https://') || rawPortal.startsWith('http://')
      ? rawPortal
      : 'https://www.angra.rj.gov.br';

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-red-700 via-amber-600 to-orange-600 text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-yellow-300" />
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
            {t.missedTitle}
          </h1>
        </div>
        <p className="text-sm sm:text-base text-white/95 max-w-2xl leading-relaxed mt-1">
          {t.missedSubtitle}
        </p>
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/20 text-xs font-bold border border-white/25">
          <MapPin className="w-3.5 h-3.5 text-yellow-300" />
          <span>
            {neighborhood ? `${neighborhood.name} — ` : ''}{city.name} ({city.state})
          </span>
        </div>
      </section>

      {/* Main 2-Column Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1: NÚMEROS DE TELEFONE */}
        <section className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border-2 border-slate-200 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Números para Reclamação</h2>
                <p className="text-xs text-slate-500">Ligue para abrir protocolo com o setor de limpeza</p>
              </div>
            </div>

            <div className="space-y-3">
              {phoneList.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors"
                >
                  <div>
                    <span className="block text-xs font-semibold text-slate-500">{item.label}</span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-900 font-mono">
                      {item.number}
                    </span>
                  </div>

                  <a
                    href={`tel:${item.clean}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xs transition-all active:scale-95 shrink-0"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Ligar Agora</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <strong>Horário de atendimento:</strong> De Segunda a Sexta em horário comercial e plantões municipais.
            </span>
          </div>
        </section>

        {/* CARD 2: SITE OFICIAL E OUVIDORIA WEB */}
        <section className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border-2 border-slate-200 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Site Oficial da Prefeitura</h2>
                <p className="text-xs text-slate-500">Abertura de chamado e protocolo pela internet</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <span className="block text-xs font-semibold text-slate-500">Órgão Responsável:</span>
                <span className="text-sm font-bold text-slate-900">{city.officialProviderName}</span>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-500">Endereço do Site Oficial:</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-blue-700 break-all">
                  {websiteUrl}
                </span>
              </div>
            </div>

            <a
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-2xl text-sm sm:text-base shadow-md transition-all active:scale-95"
            >
              <span>Acessar Site para Fazer Reclamação</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950 text-xs flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
            <span>Gera protocolo oficial de ouvidoria para você acompanhar a solução.</span>
          </div>
        </section>
      </div>

      {/* Guide Checklist: O que falar ao fazer a reclamação */}
      <section className="bg-slate-50 rounded-3xl p-6 sm:p-7 border border-slate-200 space-y-3">
        <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
          <span>O que informar ao fazer a sua reclamação por telefone ou no site:</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-700">
          <div className="p-3 rounded-2xl bg-white border border-slate-200">
            <strong className="block text-slate-900 mb-1">1. Endereço Completo:</strong>
            Nome da rua, número da residência e bairro ({neighborhood ? neighborhood.name : 'seu bairro'}).
          </div>
          <div className="p-3 rounded-2xl bg-white border border-slate-200">
            <strong className="block text-slate-900 mb-1">2. Tipo de Lixo:</strong>
            Informar se é o lixo comum domiciliar ou a coleta seletiva (recicláveis).
          </div>
          <div className="p-3 rounded-2xl bg-white border border-slate-200">
            <strong className="block text-slate-900 mb-1">3. Dia e Período:</strong>
            O dia em que a coleta estava prevista na escala e não foi recolhida.
          </div>
        </div>
      </section>
    </div>
  );
};
