import React, { useState, useEffect } from 'react';
import { Shield, Lock, Plus, Trash2, AlertTriangle, Building, Calendar, FileText, X, Star } from 'lucide-react';
import { CityData, NeighborhoodData, ServiceAlert, MissedCollectionReport, Language, AppReview } from '../types';
import { translations } from '../i18n/translations';

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const WASTE_TYPE_LABELS: Record<string, string> = {
  common: 'Lixo Comum',
  recyclable: 'Reciclável',
  organic: 'Orgânico',
  electronic: 'Eletrônico',
  special: 'Especial / Volumoso',
};

const ALERT_TYPE_LABELS: Record<ServiceAlert['type'], string> = {
  holiday: 'Feriado',
  maintenance: 'Manutenção',
  weather: 'Clima',
  delay: 'Atraso',
};

const REPORT_STATUS_LABELS: Record<MissedCollectionReport['status'], string> = {
  pending_review: 'Aguardando Análise',
  verified_by_moderator: 'Verificado',
  forwarded_to_prefeitura: 'Encaminhado ao 156',
  resolved: 'Resolvido',
};

const REVIEW_CATEGORY_LABELS: Record<AppReview['category'], string> = {
  sugestao: 'Sugestão',
  elogio: 'Elogio',
  horarios: 'Horários',
  usabilidade: 'Usabilidade',
  outro: 'Outro',
};

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  cities: CityData[];
  onUpdateCities: (cities: CityData[]) => void;
  alerts: ServiceAlert[];
  onUpdateAlerts: (alerts: ServiceAlert[]) => void;
  reports: MissedCollectionReport[];
  onUpdateReports: (reports: MissedCollectionReport[]) => void;
  reviews?: AppReview[];
  onUpdateReviews?: (reviews: AppReview[]) => void;
  lang: Language;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  cities,
  onUpdateCities,
  alerts,
  onUpdateAlerts,
  reports,
  onUpdateReports,
  reviews = [],
  onUpdateReviews,
  lang,
}) => {
  const t = translations[lang];

  // Simple secure PIN authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Active admin tab
  const [activeTab, setActiveTab] = useState<'cities' | 'schedules' | 'notices' | 'reports' | 'reviews'>('cities');

  // Review reply & inline delete confirmation state
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [replyAuthor, setReplyAuthor] = useState('Equipe Lixo no Dia');
  const [confirmDeleteReviewId, setConfirmDeleteReviewId] = useState<string | null>(null);

  // Add neighborhood modal state (replaces native prompt)
  const [addingNbCity, setAddingNbCity] = useState<CityData | null>(null);
  const [newNbNameInput, setNewNbNameInput] = useState('');

  // New city form modal state
  const [showAddCity, setShowAddCity] = useState(false);
  const [newCityName, setNewCityName] = useState('');
  const [newCityState, setNewCityState] = useState('');
  const [newCityProvider, setNewCityProvider] = useState('');
  const [newCityHelpline, setNewCityHelpline] = useState('156');
  const [newCityNeighborhood, setNewCityNeighborhood] = useState('');

  // New Alert form modal state
  const [showAddAlert, setShowAddAlert] = useState(false);
  const [newAlertCityId, setNewAlertCityId] = useState(cities[0]?.id || '');
  const [newAlertTitle, setNewAlertTitle] = useState('');
  const [newAlertMessage, setNewAlertMessage] = useState('');
  const [newAlertType, setNewAlertType] = useState<ServiceAlert['type']>('holiday');

  useEffect(() => {
    if (cities.length > 0 && !cities.some((c) => c.id === newAlertCityId)) {
      setNewAlertCityId(cities[0].id);
    }
  }, [cities, newAlertCityId, showAddAlert]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default admin password for evaluation and municipal management
    if (pinInput.trim() === 'admin' || pinInput.trim() === 'lixo2026' || pinInput.trim() === '1234') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleAddCity = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newCityName.trim();
    const cleanState = newCityState.trim().toUpperCase();
    if (!cleanName || !cleanState) return;

    const cityId = `${slugify(cleanName)}-${slugify(cleanState)}` || `cidade-${Date.now()}`;
    const nbName = newCityNeighborhood.trim() || 'Centro';
    const helpline = newCityHelpline.trim() || '156';
    const provider = newCityProvider.trim() || 'Prefeitura Municipal / Secretaria de Obras';
    const portalQuery = encodeURIComponent(`prefeitura ${cleanName} ${cleanState} coleta de lixo`);

    const newCity: CityData = {
      id: cityId,
      name: cleanName,
      state: cleanState,
      country: 'Brasil',
      countryCode: 'BR',
      coordinates: { lat: -23.55, lng: -46.63 },
      officialProviderName: provider,
      officialHelpline: helpline,
      officialPortalUrl: `https://www.google.com/search?q=${portalQuery}`,
      neighborhoods: [
        {
          id: `${cityId}-${slugify(nbName) || 'centro'}`,
          name: nbName,
          cityId,
          verificationStatus: 'official_verified',
          officialHelpline: helpline,
          lastAuditDate: new Date().toISOString().split('T')[0],
          knownStreets: ['Rua Principal', 'Avenida Central'],
          schedules: [
            {
              id: `sch-${Date.now()}-1`,
              wasteType: 'common',
              daysOfWeek: [1, 3, 5],
              shift: 'night',
              timeWindow: 'A partir das 19:00',
              frequencyDescription: 'Segunda, Quarta e Sexta',
              sourceName: provider,
              lastUpdated: new Date().toISOString().split('T')[0],
            },
            {
              id: `sch-${Date.now()}-2`,
              wasteType: 'recyclable',
              daysOfWeek: [2, 4],
              shift: 'morning',
              timeWindow: '08:00 às 13:00',
              frequencyDescription: 'Terça e Quinta',
              sourceName: 'Coleta Seletiva Municipal',
              lastUpdated: new Date().toISOString().split('T')[0],
            },
          ],
        },
      ],
    };

    if (!cities.some((c) => c.id === cityId)) {
      onUpdateCities([...cities, newCity]);
    }
    setShowAddCity(false);
    setNewCityName('');
    setNewCityState('');
    setNewCityProvider('');
    setNewCityHelpline('156');
    setNewCityNeighborhood('');
  };

  const handleAddNeighborhoodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addingNbCity) return;
    const cleanNbName = newNbNameInput.trim();
    if (!cleanNbName) return;

    const nbId = `${addingNbCity.id}-${slugify(cleanNbName) || Date.now()}`;
    const newNb: NeighborhoodData = {
      id: nbId,
      name: cleanNbName,
      cityId: addingNbCity.id,
      verificationStatus: 'official_verified',
      officialHelpline: addingNbCity.officialHelpline,
      lastAuditDate: new Date().toISOString().split('T')[0],
      schedules: [
        {
          id: `sch-${Date.now()}`,
          wasteType: 'common',
          daysOfWeek: [1, 3, 5],
          shift: 'night',
          timeWindow: 'A partir das 19:00',
          frequencyDescription: 'Seg, Qua e Sex',
          sourceName: addingNbCity.officialProviderName,
          lastUpdated: new Date().toISOString().split('T')[0],
        },
      ],
    };
    const updated = cities.map((c) =>
      c.id === addingNbCity.id
        ? { ...c, neighborhoods: [...c.neighborhoods, newNb] }
        : c
    );
    onUpdateCities(updated);
    setAddingNbCity(null);
    setNewNbNameInput('');
  };

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlertTitle || !newAlertMessage) return;

    const newAlert: ServiceAlert = {
      id: 'alert-' + Date.now(),
      cityId: newAlertCityId,
      title: newAlertTitle,
      message: newAlertMessage,
      type: newAlertType,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      officialSource: 'Comunicação Oficial Cadastrada via Painel',
      active: true,
    };

    onUpdateAlerts([newAlert, ...alerts]);
    setShowAddAlert(false);
    setNewAlertTitle('');
    setNewAlertMessage('');
  };

  const handleUpdateReportStatus = (reportId: string, newStatus: MissedCollectionReport['status']) => {
    onUpdateReports(
      reports.map((r) => (r.id === reportId ? { ...r, status: newStatus } : r))
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-slate-100 max-h-[92vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">{t.adminTitle}</h3>
              <p className="text-[11px] text-slate-500">{t.adminSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth Gate if not logged in */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-md mx-auto my-auto">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-1">{t.adminAuthTitle}</h4>
            <p className="text-xs text-slate-500 mb-6">{t.adminAuthDesc}</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Digite a senha de acesso"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-center text-sm font-semibold tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500"
                autoFocus
              />
              {authError && (
                <p className="text-xs text-red-600 font-medium">{t.adminWrongPin}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl transition"
              >
                {t.adminLoginBtn}
              </button>
            </form>
          </div>
        ) : (
          /* Logged In Management Interface */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tab navigation */}
            <div className="flex items-center gap-1 px-6 border-b border-slate-200 bg-white overflow-x-auto">
              {(
                [
                  { id: 'cities', label: t.tabCities, icon: Building },
                  { id: 'schedules', label: t.tabSchedules, icon: Calendar },
                  { id: 'notices', label: t.tabNotices, icon: AlertTriangle },
                  { id: 'reports', label: t.tabReports, icon: FileText },
                  { id: 'reviews', label: 'Avaliações e Opiniões', icon: Star },
                ] as Array<{
                  id: 'cities' | 'schedules' | 'notices' | 'reports' | 'reviews';
                  label: string;
                  icon: typeof Building;
                }>
              ).map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 py-3 px-4 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                      isActive
                        ? 'border-emerald-600 text-emerald-800'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Body */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
              {/* TAB 1: CITIES & DISTRICTS */}
              {activeTab === 'cities' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Cidades Cadastradas ({cities.length})
                    </span>
                    <button
                      onClick={() => setShowAddCity(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-700 transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.addCityBtn}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cities.map((city) => (
                      <div
                        key={city.id}
                        className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-slate-900 text-sm">
                              {city.name} - {city.state}
                            </h4>
                            <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">
                              {city.countryCode}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Concessionária: {city.officialProviderName} · Canal: {city.officialHelpline}
                          </p>
                          <p className="text-[11px] text-emerald-700 font-semibold mt-1">
                            {city.neighborhoods.length} bairro(s) cadastrado(s)
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setAddingNbCity(city);
                              setNewNbNameInput('');
                            }}
                            className="px-2.5 py-1 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                          >
                            + Bairro
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: SCHEDULES */}
              {activeTab === 'schedules' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Programações e Frequências Vigentes
                    </span>
                  </div>

                  <div className="space-y-3">
                    {cities.flatMap((c) =>
                      c.neighborhoods.flatMap((n) =>
                        n.schedules.map((s) => (
                          <div
                            key={s.id}
                            className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-slate-900">
                                  {c.name} · {n.name}
                                </span>
                                <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md">
                                  {WASTE_TYPE_LABELS[s.wasteType] || s.wasteType}
                                </span>
                              </div>
                              <p className="text-slate-600 mt-1">
                                {s.frequencyDescription} · {s.timeWindow}
                              </p>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                Fonte: {s.sourceName} · Auditado: {s.lastUpdated}
                              </p>
                            </div>
                          </div>
                        ))
                      )
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: NOTICES & ALERTS */}
              {activeTab === 'notices' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Avisos e Alterações Extraordinárias ({alerts.length})
                    </span>
                    <button
                      onClick={() => setShowAddAlert(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-700 transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.addNoticeBtn}</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {alerts.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 text-xs">
                        Nenhum aviso municipal cadastrado no momento.
                      </div>
                    ) : (
                      alerts.map((alert) => (
                        <div
                          key={alert.id}
                          className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-start justify-between gap-3 text-xs"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-slate-900">{alert.title}</span>
                              <span className="text-[10px] font-semibold bg-amber-50 text-amber-800 px-2 py-0.5 rounded">
                                {ALERT_TYPE_LABELS[alert.type] || alert.type}
                              </span>
                            </div>
                            <p className="text-slate-600 leading-relaxed">{alert.message}</p>
                            <p className="text-[11px] text-slate-400 mt-1.5">
                              Vigência: {alert.startDate} até {alert.endDate} · Fonte: {alert.officialSource}
                            </p>
                          </div>

                          <button
                            onClick={() =>
                              onUpdateAlerts(alerts.filter((a) => a.id !== alert.id))
                            }
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Remover aviso"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: REPORTS AUDITING */}
              {activeTab === 'reports' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Relatos de Moradores ("O Caminhão Não Passou") ({reports.length})
                    </span>
                  </div>

                  <div className="space-y-3">
                    {reports.length === 0 ? (
                      <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 text-xs">
                        Nenhum relato registrado até o momento.
                      </div>
                    ) : (
                      reports.map((report) => (
                        <div
                          key={report.id}
                          className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="font-bold text-slate-900">
                                {report.street} ({report.cityName} - {report.neighborhood})
                              </span>
                              <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                                {WASTE_TYPE_LABELS[report.wasteType] || report.wasteType}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                  report.status === 'verified_by_moderator'
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : report.status === 'forwarded_to_prefeitura'
                                    ? 'bg-blue-50 text-blue-800'
                                    : report.status === 'resolved'
                                    ? 'bg-purple-50 text-purple-800'
                                    : 'bg-amber-50 text-amber-800'
                                }`}
                              >
                                {REPORT_STATUS_LABELS[report.status] || report.status}
                              </span>
                            </div>
                            {report.description && (
                              <p className="text-slate-600 italic mb-1">"{report.description}"</p>
                            )}
                            <p className="text-[11px] text-slate-400">
                              Data: {report.reportedDate} · {report.confirmationsCount} confirmações de vizinhos
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              onClick={() =>
                                handleUpdateReportStatus(report.id, 'verified_by_moderator')
                              }
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition"
                            >
                              Verificar
                            </button>
                            <button
                              onClick={() =>
                                handleUpdateReportStatus(report.id, 'forwarded_to_prefeitura')
                              }
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-blue-50 text-blue-800 hover:bg-blue-100 transition"
                            >
                              Encaminhar ao 156
                            </button>
                            <button
                              onClick={() =>
                                handleUpdateReportStatus(report.id, 'resolved')
                              }
                              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
                            >
                              Resolver
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: AVALIAÇÕES E SUGESTÕES DOS MORADORES */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Avaliações e Opiniões da Comunidade ({reviews.length})
                      </h4>
                      <p className="text-xs text-slate-500">
                        Acompanhe o que os moradores estão achando da coleta e responda às sugestões de melhoria.
                      </p>
                    </div>
                  </div>

                  {reviews.length === 0 ? (
                    <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 text-xs">
                      Nenhuma avaliação enviada até o momento.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-xs sm:text-sm">
                                {rev.citizenName}
                              </span>
                              <span className="text-slate-400">•</span>
                              <span className="text-xs text-slate-600 font-medium">
                                {rev.neighborhood} ({rev.cityName})
                              </span>
                              <span className="text-slate-400">•</span>
                              <span className="text-[11px] text-slate-400 font-mono">
                                {rev.createdAt}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-0.5 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <Star
                                    key={s}
                                    className={`w-3.5 h-3.5 ${
                                      s <= rev.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">
                                {REVIEW_CATEGORY_LABELS[rev.category] || rev.category}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-800 bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                            "{rev.comment}"
                          </p>

                          {/* Resposta Oficial Existente */}
                          {rev.adminReply && (
                            <div className="p-3 rounded-xl bg-emerald-50/80 border-l-4 border-emerald-600 text-xs text-slate-800 space-y-1">
                              <div className="flex items-center justify-between font-bold text-emerald-950">
                                <span>Resposta Oficial ({rev.adminReply.authorName}):</span>
                                <span className="font-mono text-[10px] text-emerald-700">
                                  {rev.adminReply.repliedAt}
                                </span>
                              </div>
                              <p className="text-emerald-900">{rev.adminReply.message}</p>
                            </div>
                          )}

                          {/* Formulário de Resposta do Administrador */}
                          {replyingReviewId === rev.id ? (
                            <div className="p-3 rounded-xl bg-slate-100 border border-slate-300 space-y-2">
                              <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                                <span>Responder a {rev.citizenName}:</span>
                                <input
                                  type="text"
                                  value={replyAuthor}
                                  onChange={(e) => setReplyAuthor(e.target.value)}
                                  placeholder="Nome do Respondente"
                                  className="px-2 py-1 rounded-lg border border-slate-300 text-[11px] bg-white font-normal"
                                />
                              </div>
                              <textarea
                                value={replyMessage}
                                onChange={(e) => setReplyMessage(e.target.value)}
                                rows={2}
                                placeholder="Digite sua resposta oficial ou esclarecimento ao morador..."
                                className="w-full p-2 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-emerald-500"
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setReplyingReviewId(null);
                                    setReplyMessage('');
                                  }}
                                  className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200"
                                >
                                  Cancelar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!replyMessage.trim() || !onUpdateReviews) return;
                                    const now = new Date();
                                    const formattedDate = `${now.getFullYear()}-${String(
                                      now.getMonth() + 1
                                    ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(
                                      now.getHours()
                                    ).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
                                    const updated = reviews.map((r) =>
                                      r.id === rev.id
                                        ? {
                                            ...r,
                                            adminReply: {
                                              message: replyMessage.trim(),
                                              repliedAt: formattedDate,
                                              authorName: replyAuthor.trim() || 'Equipe Lixo no Dia',
                                            },
                                          }
                                        : r
                                    );
                                    onUpdateReviews(updated);
                                    setReplyingReviewId(null);
                                    setReplyMessage('');
                                  }}
                                  className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800"
                                >
                                  Salvar Resposta Oficial
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-[11px] text-slate-500 font-medium">
                                {rev.wouldRecommend ? '✓ Recomenda o app' : '✗ Não recomendou'} •{' '}
                                {rev.helpfulCount} vizinhos acharam útil
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => {
                                    setReplyingReviewId(rev.id);
                                    setReplyMessage(rev.adminReply ? rev.adminReply.message : '');
                                  }}
                                  className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition"
                                >
                                  {rev.adminReply ? 'Editar Resposta' : 'Responder Morador'}
                                </button>
                                {onUpdateReviews && (
                                  confirmDeleteReviewId === rev.id ? (
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onUpdateReviews(reviews.filter((r) => r.id !== rev.id));
                                          setConfirmDeleteReviewId(null);
                                        }}
                                        className="px-2 py-1 text-[11px] font-bold rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                                      >
                                        Confirmar
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteReviewId(null)}
                                        className="px-2 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
                                      >
                                        Cancelar
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteReviewId(rev.id)}
                                      className="p-1 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                                      title="Excluir Avaliação"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal: Add City */}
        {showAddCity && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 text-base mb-4">Adicionar Nova Cidade</h4>
              <form onSubmit={handleAddCity} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nome da Cidade:</label>
                  <input
                    type="text"
                    value={newCityName}
                    onChange={(e) => setNewCityName(e.target.value)}
                    placeholder="Ex: Campinas"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Estado (UF):</label>
                  <input
                    type="text"
                    value={newCityState}
                    onChange={(e) => setNewCityState(e.target.value)}
                    placeholder="Ex: SP"
                    maxLength={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Concessionária Oficial:</label>
                  <input
                    type="text"
                    value={newCityProvider}
                    onChange={(e) => setNewCityProvider(e.target.value)}
                    placeholder="Ex: Renova Ambiental / Prefeitura"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Bairro Inicial (opcional):</label>
                  <input
                    type="text"
                    value={newCityNeighborhood}
                    onChange={(e) => setNewCityNeighborhood(e.target.value)}
                    placeholder="Ex: Centro"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Telefone / Central:</label>
                  <input
                    type="text"
                    value={newCityHelpline}
                    onChange={(e) => setNewCityHelpline(e.target.value)}
                    placeholder="Ex: 156"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddCity(false);
                      setNewCityNeighborhood('');
                      setNewCityHelpline('156');
                    }}
                    className="px-3 py-1.5 text-slate-600 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700"
                  >
                    Cadastrar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Add Neighborhood (replaces native prompt) */}
        {addingNbCity && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 text-base mb-1">Adicionar Bairro</h4>
              <p className="text-xs text-slate-500 mb-4">Cidade: {addingNbCity.name} - {addingNbCity.state}</p>
              <form onSubmit={handleAddNeighborhoodSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nome do Bairro:</label>
                  <input
                    type="text"
                    value={newNbNameInput}
                    onChange={(e) => setNewNbNameInput(e.target.value)}
                    placeholder="Ex: Vila Nova"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                    required
                    autoFocus
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setAddingNbCity(null);
                      setNewNbNameInput('');
                    }}
                    className="px-3 py-1.5 text-slate-600 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700"
                  >
                    Salvar Bairro
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Add Alert */}
        {showAddAlert && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 text-base mb-4">Novo Aviso Municipal</h4>
              <form onSubmit={handleAddAlert} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Cidade:</label>
                  <select
                    value={newAlertCityId}
                    onChange={(e) => setNewAlertCityId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  >
                    {cities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} - {c.state}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tipo de Aviso:</label>
                  <select
                    value={newAlertType}
                    onChange={(e) => setNewAlertType(e.target.value as ServiceAlert['type'])}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                  >
                    <option value="holiday">Feriado</option>
                    <option value="maintenance">Manutenção</option>
                    <option value="weather">Clima / Chuvas</option>
                    <option value="delay">Atraso na Coleta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Título do Aviso:</label>
                  <input
                    type="text"
                    value={newAlertTitle}
                    onChange={(e) => setNewAlertTitle(e.target.value)}
                    placeholder="Ex: Coletas antecipadas no feriado de finados"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Mensagem Oficial:</label>
                  <textarea
                    value={newAlertMessage}
                    onChange={(e) => setNewAlertMessage(e.target.value)}
                    rows={3}
                    placeholder="Detalhes divulgados pelo órgão municipal..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 resize-none"
                    required
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddAlert(false)}
                    className="px-3 py-1.5 text-slate-600 font-medium"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700"
                  >
                    Publicar Aviso
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
