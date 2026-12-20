import React, { useState, useEffect } from 'react';
import { Bell, Clock, Volume2, ShieldCheck, CheckCircle2, AlertCircle, X, Send } from 'lucide-react';
import { NotificationSettings, WasteType, Language } from '../types';
import { translations } from '../i18n/translations';

interface NotificationSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

const STORAGE_NOTIF_KEY = 'lixono_dia_notif_prefs';

export const NotificationSettingsModal: React.FC<NotificationSettingsModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = translations[lang];

  const [settings, setSettings] = useState<NotificationSettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_NOTIF_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {
      enabled: true,
      remindTiming: 'eve_20h',
      selectedWasteTypes: ['common', 'recyclable', 'organic'],
      sound: true,
    };
  });

  const [browserPermission, setBrowserPermission] = useState<NotificationPermission>('default');
  const [testSentToast, setTestSentToast] = useState<string | null>(null);
  const [notificationSupported, setNotificationSupported] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotificationSupported(true);
      setBrowserPermission(Notification.permission);
    } else {
      setNotificationSupported(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const playChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch {}
  };

  const handleRequestPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        setBrowserPermission(perm);
        if (perm === 'granted') {
          setSettings((prev) => ({ ...prev, enabled: true }));
        }
      } catch {
        setTestSentToast('Este navegador ou janela incorporada bloqueou o pedido de notificação. Você ainda pode salvar suas preferências e alertas sonoros.');
        setTimeout(() => setTestSentToast(null), 5000);
      }
    } else {
      setTestSentToast('Notificações nativas não são suportadas neste navegador.');
      setTimeout(() => setTestSentToast(null), 4000);
    }
  };

  const handleSave = () => {
    try {
      localStorage.setItem(STORAGE_NOTIF_KEY, JSON.stringify(settings));
    } catch {}
    setTestSentToast('Preferências salvas com sucesso!');
    setTimeout(() => {
      setTestSentToast(null);
      onClose();
    }, 800);
  };

  const handleTestNotification = () => {
    if (settings.sound) {
      playChime();
    }

    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(t.notifSampleTitle, {
          body: t.notifSampleBody,
          icon: '/pwa-192x192.png',
        });
      } catch (err) {
        console.error('Notification error', err);
      }
    }

    setTestSentToast(
      settings.sound
        ? 'Notificação de teste disparada com alerta sonoro!'
        : 'Notificação de teste disparada com sucesso!'
    );
    setTimeout(() => setTestSentToast(null), 4000);
  };

  const toggleWasteType = (type: WasteType) => {
    setSettings((prev) => {
      const exists = prev.selectedWasteTypes.includes(type);
      return {
        ...prev,
        selectedWasteTypes: exists
          ? prev.selectedWasteTypes.filter((t) => t !== type)
          : [...prev.selectedWasteTypes, type],
      };
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">{t.notifModalTitle}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 mt-3">{t.notifModalDesc}</p>

        {testSentToast && (
          <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{testSentToast}</span>
          </div>
        )}

        {/* Browser permission bar */}
        <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-bold text-slate-800 block">Status no Navegador:</span>
            <span className="text-slate-500">
              {!notificationSupported
                ? 'Não suportado neste navegador'
                : browserPermission === 'granted'
                ? t.notifGranted
                : browserPermission === 'denied'
                ? t.notifDenied
                : 'Permissão pendente de autorização'}
            </span>
          </div>

          {notificationSupported && browserPermission !== 'granted' && (
            <button
              type="button"
              onClick={handleRequestPermission}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 transition"
            >
              Autorizar
            </button>
          )}
        </div>

        {/* Timing options */}
        <div className="mt-5">
          <label className="block text-xs font-bold text-slate-700 mb-2">
            {t.notifTiming}
          </label>
          <div className="space-y-2">
            {[
              { id: 'eve_20h', label: t.timingEve20 },
              { id: 'morning_7h', label: t.timingMorning7 },
              { id: '2h_before', label: t.timing2hBefore },
            ].map((timing) => (
              <label
                key={timing.id}
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  settings.remindTiming === timing.id
                    ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950 font-medium'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <input
                  type="radio"
                  name="timing"
                  value={timing.id}
                  checked={settings.remindTiming === timing.id}
                  onChange={() =>
                    setSettings((prev) => ({
                      ...prev,
                      remindTiming: timing.id as 'eve_20h' | 'morning_7h' | '2h_before',
                    }))
                  }
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-xs">{timing.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Waste types selection */}
        <div className="mt-5">
          <label className="block text-xs font-bold text-slate-700 mb-2">
            {t.notifSelectTypes}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'common', label: t.wasteCommon },
              { id: 'recyclable', label: t.wasteRecyclable },
              { id: 'organic', label: t.wasteOrganic },
              { id: 'bulky', label: t.wasteBulky },
            ].map((waste) => {
              const isChecked = settings.selectedWasteTypes.includes(waste.id as WasteType);
              return (
                <button
                  type="button"
                  key={waste.id}
                  onClick={() => toggleWasteType(waste.id as WasteType)}
                  className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                    isChecked
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {isChecked ? '✓ ' : '+ '}
                  {waste.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sound Alert Toggle */}
        <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <div>
              <span className="text-xs font-bold text-slate-800 block">Som de Alerta nos Lembretes</span>
              <span className="text-[11px] text-slate-500">Toca um aviso sonoro suave ao testar ou disparar lembrete.</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSettings((prev) => ({ ...prev, sound: !prev.sound }))}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors shrink-0 ${
              settings.sound ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
            role="switch"
            aria-checked={settings.sound}
            aria-label="Ativar ou desativar som de alerta"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.sound ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleTestNotification}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition"
          >
            <Send className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.notifTestBtn}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              {t.cancelBtn}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition shadow-xs"
            >
              {t.notifSaveBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
