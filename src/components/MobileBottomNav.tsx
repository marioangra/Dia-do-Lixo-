import React from 'react';
import { Home, Radar, BookOpen, AlertTriangle, Star } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface MobileBottomNavProps {
  currentTab: string;
  setCurrentTab: (tab: 'home' | 'radar' | 'recycling' | 'missed' | 'reviews' | 'admin') => void;
  lang: Language;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentTab,
  setCurrentTab,
  lang,
}) => {
  const t = translations[lang];

  const tabs = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'radar', label: t.navRadar, icon: Radar },
    { id: 'recycling', label: t.navRecycling, icon: BookOpen },
    { id: 'missed', label: t.navMissedTruck, icon: AlertTriangle },
    { id: 'reviews', label: t.navReviews, icon: Star },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1 px-1">
      <div className="grid grid-cols-5 items-center h-14">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id as 'home' | 'radar' | 'recycling' | 'missed' | 'reviews' | 'admin')}
              className={`flex flex-col items-center justify-center min-h-[48px] py-1 transition-colors ${
                isActive ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className={`text-[9px] sm:text-[10px] font-medium tracking-tight mt-0.5 truncate max-w-[62px] ${
                isActive ? 'font-bold text-emerald-800' : ''
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
