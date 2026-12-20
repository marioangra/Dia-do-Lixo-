import React from 'react';
import { Bell, Shield, Play } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';
import logoImg from '../assets/images/logo_lixo_no_dia_1791657039901.jpg';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: 'home' | 'radar' | 'recycling' | 'missed' | 'reviews' | 'admin') => void;
  lang: Language;
  onOpenNotifications: () => void;
  onOpenAdmin: () => void;
  onOpenPlayStore: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  lang,
  onOpenNotifications,
  onOpenAdmin,
  onOpenPlayStore,
}) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark with Real Logo Image */}
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 text-left focus:outline-none group whitespace-nowrap shrink-0"
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-emerald-200 group-hover:scale-105 transition-transform bg-emerald-50 shrink-0">
            <img
              src={logoImg}
              alt="Logo Lixo no Dia"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
              {t.appName}
            </span>
          </div>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-5 text-sm font-semibold text-slate-700">
          <button
            onClick={() => setCurrentTab('home')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              currentTab === 'home'
                ? 'text-emerald-700 font-bold border-b-2 border-emerald-600'
                : 'hover:text-emerald-700'
            }`}
          >
            {t.navHome}
          </button>
          <button
            onClick={() => setCurrentTab('radar')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              currentTab === 'radar'
                ? 'text-emerald-700 font-bold border-b-2 border-emerald-600'
                : 'hover:text-emerald-700'
            }`}
          >
            {t.navRadar}
          </button>
          <button
            onClick={() => setCurrentTab('recycling')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              currentTab === 'recycling'
                ? 'text-emerald-700 font-bold border-b-2 border-emerald-600'
                : 'hover:text-emerald-700'
            }`}
          >
            {t.navRecycling}
          </button>
          <button
            onClick={() => setCurrentTab('missed')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              currentTab === 'missed'
                ? 'text-emerald-700 font-bold border-b-2 border-emerald-600'
                : 'hover:text-emerald-700'
            }`}
          >
            {t.navMissedTruck}
          </button>
          <button
            onClick={() => setCurrentTab('reviews')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              currentTab === 'reviews'
                ? 'text-emerald-700 font-bold border-b-2 border-emerald-600'
                : 'hover:text-emerald-700'
            }`}
          >
            {t.navReviews}
          </button>
        </nav>

        {/* Zone 3: Functional utilities (Play Store, Reminders, Admin) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Play Store Guide Trigger */}
          <button
            onClick={onOpenPlayStore}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold transition-all shadow-2xs"
            title="Como colocar na Play Store"
            aria-label="Como colocar na Play Store"
          >
            <Play className="w-3.5 h-3.5 text-emerald-700 fill-emerald-700" />
            <span className="hidden sm:inline">Play Store</span>
          </button>

          {/* Reminder / Notification modal trigger */}
          <button
            onClick={onOpenNotifications}
            className="p-2 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
            title={t.navSettings}
            aria-label={t.navSettings}
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* Admin panel trigger */}
          <button
            onClick={onOpenAdmin}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            title={t.navAdmin}
            aria-label={t.navAdmin}
          >
            <Shield className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
