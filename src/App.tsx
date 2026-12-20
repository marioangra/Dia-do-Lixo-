import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LocationSelector } from './components/LocationSelector';
import { NextCollectionHero } from './components/NextCollectionHero';
import { CityMapView } from './components/CityMapView';
import { SmartCalendar } from './components/SmartCalendar';
import { CollectionRadar } from './components/CollectionRadar';
import { ReportMissedTruck } from './components/ReportMissedTruck';
import { RecyclingGuide } from './components/RecyclingGuide';
import { NotificationSettingsModal } from './components/NotificationSettingsModal';
import { AdminPanel } from './components/AdminPanel';
import { ContributeDataModal } from './components/ContributeDataModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { PlayStoreGuideModal } from './components/PlayStoreGuideModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ReviewsAndFeedback } from './components/ReviewsAndFeedback';
import {
  CityData,
  NeighborhoodData,
  ServiceAlert,
  MissedCollectionReport,
  Language,
  AppReview,
} from './types';
import {
  getStoredCities,
  saveStoredCities,
  getStoredAlerts,
  saveStoredAlerts,
  getStoredReports,
  saveStoredReports,
  getStoredReviews,
  saveStoredReviews,
} from './data/mockData';
import { translations } from './i18n/translations';
import { BookOpen, AlertTriangle, Radar, Star } from 'lucide-react';
import fundoEcoBannerImg from './assets/images/fundo_eco_banner_1791657066433.jpg';

type AppTab = 'home' | 'radar' | 'recycling' | 'missed' | 'reviews' | 'admin';

const getInitialTab = (): AppTab => {
  try {
    const param = new URLSearchParams(window.location.search).get('tab');
    if (param === 'home' || param === 'radar' || param === 'recycling' || param === 'missed' || param === 'reviews') {
      return param;
    }
  } catch {
    // ignore invalid URL environments
  }
  return 'home';
};

export default function App() {
  // Exclusively Brazilian Portuguese
  const lang: Language = 'pt-BR';
  const t = translations[lang];

  // Google Maps Quota state
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  // Persistent dataset states
  const [cities, setCities] = useState<CityData[]>(getStoredCities);
  const [alerts, setAlerts] = useState<ServiceAlert[]>(getStoredAlerts);
  const [reports, setReports] = useState<MissedCollectionReport[]>(getStoredReports);
  const [reviews, setReviews] = useState<AppReview[]>(getStoredReviews);

  // Sync back to storage on updates
  const handleUpdateCities = (updated: CityData[]) => {
    setCities(updated);
    saveStoredCities(updated);
  };

  const handleUpdateAlerts = (updated: ServiceAlert[]) => {
    setAlerts(updated);
    saveStoredAlerts(updated);
  };

  const handleUpdateReports = (updated: MissedCollectionReport[]) => {
    setReports(updated);
    saveStoredReports(updated);
  };

  const handleUpdateReviews = (updated: AppReview[]) => {
    setReviews(updated);
    saveStoredReviews(updated);
  };

  const handleAddReview = (newReview: AppReview) => {
    setReviews((prev) => {
      const updated = [newReview, ...prev];
      saveStoredReviews(updated);
      return updated;
    });
  };

  const handleLikeReview = (reviewId: string) => {
    setReviews((prev) => {
      const updated = prev.map((r) =>
        r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r
      );
      saveStoredReviews(updated);
      return updated;
    });
  };

  const handleAddReport = (report: MissedCollectionReport) => {
    setReports((prev) => {
      const updated = [report, ...prev];
      saveStoredReports(updated);
      return updated;
    });
  };

  const handleConfirmReport = (reportId: string) => {
    setReports((prev) => {
      const updated = prev.map((r) =>
        r.id === reportId ? { ...r, confirmationsCount: r.confirmationsCount + 1 } : r
      );
      saveStoredReports(updated);
      return updated;
    });
  };

  const normText = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  const handleDynamicCityAdd = (newCity: CityData) => {
    setCities((prev) => {
      if (prev.some((c) => c.id === newCity.id)) return prev;
      const updated = [...prev, newCity];
      saveStoredCities(updated);
      return updated;
    });
  };

  const handleSaveOrUpdateNeighborhood = (cityId: string, neighborhood: NeighborhoodData) => {
    setCities((prev) => {
      const updated = prev.map((c) => {
        if (c.id === cityId) {
          const existingIdx = c.neighborhoods.findIndex(
            (n) => n.id === neighborhood.id || normText(n.name) === normText(neighborhood.name)
          );
          const newNeighborhoods = [...c.neighborhoods];
          if (existingIdx >= 0) {
            newNeighborhoods[existingIdx] = neighborhood;
          } else {
            newNeighborhoods.push(neighborhood);
          }
          return { ...c, neighborhoods: newNeighborhoods };
        }
        return c;
      });
      saveStoredCities(updated);
      return updated;
    });
  };

  const handleUpsertCityAndNeighborhood = (city: CityData, neighborhood: NeighborhoodData) => {
    setCities((prev) => {
      const exists = prev.some((c) => c.id === city.id);
      const base = exists ? prev : [...prev, city];
      const updated = base.map((c) => {
        if (c.id !== city.id) return c;
        const existingIdx = c.neighborhoods.findIndex(
          (n) => n.id === neighborhood.id || normText(n.name) === normText(neighborhood.name)
        );
        const newNeighborhoods = [...c.neighborhoods];
        if (existingIdx >= 0) {
          newNeighborhoods[existingIdx] = neighborhood;
        } else {
          newNeighborhoods.push(neighborhood);
        }
        return { ...c, neighborhoods: newNeighborhoods };
      });
      saveStoredCities(updated);
      return updated;
    });
  };

  // Selection states
  const [selectedCity, setSelectedCity] = useState<CityData>(() => cities[0]);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<NeighborhoodData | null>(
    () => cities[0]?.neighborhoods[0] || null
  );
  const [selectedStreet, setSelectedStreet] = useState<string>('');
  const [activeCep, setActiveCep] = useState<string>('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  // Active view tab: 'home' | 'radar' | 'recycling' | 'missed' | 'reviews' | 'admin'
  const [currentTab, setCurrentTab] = useState<AppTab>(getInitialTab);

  // Modals state
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [privacyInitialTab, setPrivacyInitialTab] = useState<'privacy' | 'terms'>('privacy');
  const [showPlayStoreModal, setShowPlayStoreModal] = useState(false);

  const navigateToTab = (tab: AppTab) => {
    if (tab === 'admin') {
      setShowAdminModal(true);
      return;
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If cities list is updated, refresh selectedCity/selectedNeighborhood references safely
  useEffect(() => {
    const freshCity = cities.find((c) => c.id === selectedCity.id);
    if (!freshCity) {
      if (cities[0]) {
        setSelectedCity(cities[0]);
        setSelectedNeighborhood(cities[0].neighborhoods[0] || null);
      }
      return;
    }
    setSelectedCity(freshCity);
    if (selectedNeighborhood) {
      const freshNb = freshCity.neighborhoods.find((n) => n.id === selectedNeighborhood.id);
      setSelectedNeighborhood(freshNb || freshCity.neighborhoods[0] || null);
    } else {
      setSelectedNeighborhood(freshCity.neighborhoods[0] || null);
    }
  }, [cities]);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      {/* Decorative Atmospheric Background Wallpaper */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.06] mix-blend-multiply">
        <img
          src={fundoEcoBannerImg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Quota Notice Banner if exceeded */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <Header
        currentTab={currentTab}
        setCurrentTab={navigateToTab}
        lang={lang}
        onOpenNotifications={() => setShowNotificationsModal(true)}
        onOpenAdmin={() => setShowAdminModal(true)}
        onOpenPlayStore={() => setShowPlayStoreModal(true)}
      />

      {/* Main Content Viewport Container */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Global Location Selector with CEP & GPS verification */}
        <LocationSelector
          cities={cities}
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
          selectedNeighborhood={selectedNeighborhood}
          setSelectedNeighborhood={setSelectedNeighborhood}
          selectedStreet={selectedStreet}
          setSelectedStreet={setSelectedStreet}
          lang={lang}
          onDynamicCityAdd={handleDynamicCityAdd}
          onSaveOrUpdateNeighborhood={handleSaveOrUpdateNeighborhood}
          onUpsertCityAndNeighborhood={handleUpsertCityAndNeighborhood}
          onLocationResolved={({ cep, coords }) => {
            if (cep !== undefined) setActiveCep(cep);
            if (coords !== undefined) setUserCoords(coords);
          }}
        />

        {/* TAB 1: HOME VIEW */}
        {currentTab === 'home' && (
          <div className="space-y-6">
            {/* The Big Hero Card with "QUANDO O LIXO PASSA NA SUA RUA?" and Brand Logo */}
            <NextCollectionHero
              city={selectedCity}
              neighborhood={selectedNeighborhood}
              street={selectedStreet}
              lang={lang}
              onOpenNotifications={() => setShowNotificationsModal(true)}
              onOpenReportMissed={() => navigateToTab('missed')}
            />

            {/* Live Interactive Google Map with City Hall & Neighborhood Pickup Pin */}
            <div id="map-view-section">
              <CityMapView
                city={selectedCity}
                neighborhood={selectedNeighborhood}
                street={selectedStreet}
                cep={activeCep}
                userCoords={userCoords}
              />
            </div>

            {/* Smart Calendar Matrix */}
            <SmartCalendar
              neighborhood={selectedNeighborhood}
              alerts={alerts}
              lang={lang}
            />

            {/* Quick Feature Shortcut Cards with Image Accents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => navigateToTab('radar')}
                className="relative overflow-hidden p-6 bg-white rounded-3xl border border-slate-200 text-left hover:border-emerald-300 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Radar className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{t.navRadar}</h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Consulte os comunicados oficiais e a situação da operação no seu bairro.
                </p>
              </button>

              <button
                onClick={() => navigateToTab('recycling')}
                className="relative overflow-hidden p-6 bg-white rounded-3xl border border-slate-200 text-left hover:border-emerald-300 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{t.navRecycling}</h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Descubra onde descartar caixas de pizza, espelhos, óleo e baterias.
                </p>
              </button>

              <button
                onClick={() => navigateToTab('missed')}
                className="relative overflow-hidden p-6 bg-white rounded-3xl border border-slate-200 text-left hover:border-amber-300 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">{t.navMissedTruck}</h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Relate falhas no recolhimento e acesse o canal 156 da sua prefeitura.
                </p>
              </button>

              <button
                onClick={() => navigateToTab('reviews')}
                className="relative overflow-hidden p-6 bg-white rounded-3xl border border-slate-200 text-left hover:border-yellow-400 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-yellow-100 text-yellow-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <h3 className="font-bold text-slate-900 text-sm">{t.navReviews}</h3>
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800">Grátis</span>
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Avalie o app, dê sugestões de melhoria para seu bairro e veja a opinião dos vizinhos.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: RADAR VIEW */}
        {currentTab === 'radar' && (
          <div className="space-y-6">
            <CityMapView
              city={selectedCity}
              neighborhood={selectedNeighborhood}
              street={selectedStreet}
              cep={activeCep}
              userCoords={userCoords}
            />
            <CollectionRadar
              city={selectedCity}
              neighborhood={selectedNeighborhood}
              alerts={alerts}
              lang={lang}
            />
          </div>
        )}

        {/* TAB 3: RECYCLING GUIDE VIEW */}
        {currentTab === 'recycling' && <RecyclingGuide lang={lang} />}

        {/* TAB 4: MISSED TRUCK VIEW */}
        {currentTab === 'missed' && (
          <ReportMissedTruck
            city={selectedCity}
            neighborhood={selectedNeighborhood}
            reports={reports}
            onAddReport={handleAddReport}
            onConfirmReport={handleConfirmReport}
            lang={lang}
          />
        )}

        {/* TAB 5: AVALIAÇÕES E SUGESTÕES DA COMUNIDADE */}
        {currentTab === 'reviews' && (
          <ReviewsAndFeedback
            reviews={reviews}
            onAddReview={handleAddReview}
            onLikeReview={handleLikeReview}
            selectedCity={selectedCity}
            selectedNeighborhood={selectedNeighborhood}
          />
        )}
      </main>

      {/* Persistent Footer */}
      <Footer
        lang={lang}
        onOpenAdmin={() => setShowAdminModal(true)}
        onContribute={() => setShowContributeModal(true)}
        onOpenPrivacyPolicy={(tab) => {
          setPrivacyInitialTab(tab || 'privacy');
          setShowPrivacyModal(true);
        }}
        onOpenPlayStore={() => setShowPlayStoreModal(true)}
      />

      {/* Mobile Ergonomic Bottom Navigation Bar */}
      <MobileBottomNav
        currentTab={currentTab}
        setCurrentTab={navigateToTab}
        lang={lang}
      />

      {/* Offline Toast Indicator */}
      <OfflineIndicator lang={lang} />

      {/* Modals */}
      <NotificationSettingsModal
        isOpen={showNotificationsModal}
        onClose={() => setShowNotificationsModal(false)}
        lang={lang}
      />

      <AdminPanel
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        cities={cities}
        onUpdateCities={handleUpdateCities}
        alerts={alerts}
        onUpdateAlerts={handleUpdateAlerts}
        reports={reports}
        onUpdateReports={handleUpdateReports}
        reviews={reviews}
        onUpdateReviews={handleUpdateReviews}
        lang={lang}
      />

      <ContributeDataModal
        isOpen={showContributeModal}
        onClose={() => setShowContributeModal(false)}
        lang={lang}
      />

      <PrivacyPolicyModal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
        lang={lang}
        initialTab={privacyInitialTab}
      />

      <PlayStoreGuideModal
        isOpen={showPlayStoreModal}
        onClose={() => setShowPlayStoreModal(false)}
        lang={lang}
      />
    </div>
  );
}
