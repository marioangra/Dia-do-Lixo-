import React from 'react';
import { Calendar, Shield, Play } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface FooterProps {
  lang: Language;
  onOpenAdmin: () => void;
  onContribute: () => void;
  onOpenPrivacyPolicy: (tab?: 'privacy' | 'terms') => void;
  onOpenPlayStore: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenAdmin,
  onContribute,
  onOpenPrivacyPolicy,
  onOpenPlayStore,
}) => {
  const t = translations[lang];

  return (
    <footer className="mt-16 bg-white border-t border-slate-200 text-slate-600 text-xs py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-100">
          {/* Col 1: Brand & Mission */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="text-base font-bold text-slate-900">{t.appName}</span>
            </div>
            <p className="text-slate-500 max-w-md leading-relaxed">
              {t.footerAbout}
            </p>
            <p className="text-[11px] text-slate-400">
              {t.privacyNotice}
            </p>
          </div>

          {/* Col 2: Useful Links */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
              Plataforma & Gestão
            </h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <button
                  onClick={onOpenPlayStore}
                  className="hover:text-emerald-700 transition text-left flex items-center gap-1.5 font-semibold text-emerald-800"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-700 fill-emerald-700" />
                  <span>Como Publicar na Play Store</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onContribute}
                  className="hover:text-emerald-700 transition text-left"
                >
                  {t.footerContribute}
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-emerald-700 transition text-left flex items-center gap-1"
                >
                  <Shield className="w-3 h-3" />
                  <span>Painel de Gestão Municipal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Guidelines & Legal */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
              Transparência & Privacidade
            </h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <button
                  onClick={() => onOpenPrivacyPolicy('privacy')}
                  className="hover:text-emerald-700 transition text-left"
                >
                  Política de Privacidade (LGPD)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPrivacyPolicy('terms')}
                  className="hover:text-emerald-700 transition text-left"
                >
                  Termos de Uso
                </button>
              </li>
              <li className="text-emerald-700 font-semibold flex items-center gap-1">
                <span>Conexão Segura (HTTPS)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} {t.appName} — Todos os direitos reservados.</p>
          <div className="flex items-center gap-1 text-slate-500">
            <span>Desenvolvido para cidades sustentáveis e limpas</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
