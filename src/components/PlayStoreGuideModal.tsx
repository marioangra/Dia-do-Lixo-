import React, { useState } from 'react';
import {
  X,
  Play,
  Smartphone,
  Download,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Globe,
  FileCode,
  PackageCheck,
  Copy,
  Check,
} from 'lucide-react';
import { Language } from '../types';

interface PlayStoreGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
}

export const PlayStoreGuideModal: React.FC<PlayStoreGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'pwa' | 'twa' | 'checklist'>('pwa');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    const finish = () => {
      setCopiedText(id);
      setTimeout(() => setCopiedText(null), 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
        } catch {}
        document.body.removeChild(ta);
        finish();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {}
      document.body.removeChild(ta);
      finish();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header Modal */}
        <div className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-700 p-5 sm:p-6 text-white relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0">
                <Play className="w-6 h-6 text-amber-300 fill-amber-300" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/40 text-emerald-100 text-[11px] font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  Guia Oficial de Publicação
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Como Publicar na Google Play Store
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
                  Seu aplicativo <strong>Lixo no Dia</strong> já é um PWA completo e está 100% pronto para a Play Store!
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Pills */}
          <div className="flex items-center gap-2 mt-5 pt-3 border-t border-white/15">
            <button
              onClick={() => setActiveTab('pwa')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'pwa'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              1. Instalação Imediata (Grátis)
            </button>
            <button
              onClick={() => setActiveTab('twa')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'twa'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <PackageCheck className="w-3.5 h-3.5" />
              2. Play Store Oficial (TWA / APK)
            </button>
            <button
              onClick={() => setActiveTab('checklist')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'checklist'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              3. Checklist Google Play
            </button>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="p-5 sm:p-6 max-h-[68vh] overflow-y-auto space-y-5 text-slate-800 text-sm">
          {activeTab === 'pwa' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <h3 className="font-extrabold text-emerald-900 text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-700" />
                  Você já pode usar como Aplicativo agora mesmo!
                </h3>
                <p className="text-xs sm:text-sm text-emerald-800 mt-1 leading-relaxed">
                  O <strong>Lixo no Dia</strong> foi configurado com <strong>PWA (Progressive Web App)</strong>. Qualquer usuário no Android já pode colocá-lo na tela inicial como um app nativo, sem pagar nada e sem precisar baixar na Play Store.
                </p>
              </div>

              <h4 className="font-bold text-slate-900 text-sm">Passo a passo no Celular Android:</h4>
              <ol className="space-y-3">
                <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">1</span>
                  <div>
                    <strong className="text-slate-900 block text-xs sm:text-sm">Abra no Google Chrome</strong>
                    <span className="text-xs text-slate-600">Acesse o link do app no celular. O Chrome detectará o aplicativo automaticamente.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">2</span>
                  <div>
                    <strong className="text-slate-900 block text-xs sm:text-sm">Clique em "Instalar Aplicativo"</strong>
                    <span className="text-xs text-slate-600">Toque nos 3 pontinhos do Chrome no canto superior direito e clique em <strong>"Instalar aplicativo"</strong> (ou toque no botão verde "Instalar App" no topo).</span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">3</span>
                  <div>
                    <strong className="text-slate-900 block text-xs sm:text-sm">Ícone oficial na gaveta de apps</strong>
                    <span className="text-xs text-slate-600">Ele abre em tela cheia, sem barra de navegação, com ícone próprio e funciona offline!</span>
                  </div>
                </li>
              </ol>

              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('twa')}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition-all shadow-md"
                >
                  <span>Quero colocar na Play Store oficial para todo mundo baixar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'twa' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900">
                <h3 className="font-extrabold text-base flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-700" />
                  Método Oficial do Google: TWA (Trusted Web Activity)
                </h3>
                <p className="text-xs sm:text-sm text-blue-800 mt-1 leading-relaxed">
                  O Google permite publicar qualquer Web App diretamente na Play Store gerando um pacote <strong>.aab (Android App Bundle)</strong> com o <strong>PWABuilder</strong> da Microsoft ou o <strong>Bubblewrap</strong> do Google.
                </p>
              </div>

              <h4 className="font-bold text-slate-900 text-sm">Os 4 Passos Rápidos para Publicar:</h4>

              <div className="space-y-3">
                {/* Passo 1 */}
                <div className="p-3.5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center">1</span>
                      <h5 className="font-bold text-slate-900 text-sm">Gerar o pacote no PWABuilder (Gratuito)</h5>
                    </div>
                    <a
                      href="https://www.pwabuilder.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                    >
                      Abrir pwabuilder.com <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="text-xs text-slate-600 mt-2 space-y-1 list-disc list-inside">
                    <li>Acesse <strong>www.pwabuilder.com</strong> no computador.</li>
                    <li>Cole a URL do seu site publicado e clique em <strong>Start</strong>.</li>
                    <li>O site verificará o <code>manifest.json</code> e os ícones (já configurados 100%).</li>
                    <li>Clique em <strong>Package for Stores</strong> &gt; <strong>Google Play</strong>.</li>
                    <li>Baixe o arquivo <code>.zip</code> com seu arquivo <strong>.aab</strong> pronto e assinado!</li>
                  </ul>
                </div>

                {/* Passo 2 */}
                <div className="p-3.5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center">2</span>
                      <h5 className="font-bold text-slate-900 text-sm">Criar conta no Google Play Console</h5>
                    </div>
                    <a
                      href="https://play.google.com/console"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                    >
                      play.google.com/console <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Taxa única de <strong>$25 dólares</strong> (paga apenas 1 vez na vida para o Google). Permite publicar quantos aplicativos você quiser.
                  </p>
                </div>

                {/* Passo 3 */}
                <div className="p-3.5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center">3</span>
                    <h5 className="font-bold text-slate-900 text-sm">Configurar o Digital Asset Links (.well-known)</h5>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Para o app abrir sem barra de URL no topo, o PWABuilder te dará um arquivo chamado <code>assetlinks.json</code> com a chave SHA-256 do seu app. Basta colocar esse arquivo na pasta pública do servidor.
                  </p>
                </div>

                {/* Passo 4 */}
                <div className="p-3.5 rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs flex items-center justify-center">4</span>
                    <h5 className="font-bold text-slate-900 text-sm">Subir o .aab e Enviar para Revisão</h5>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    No Google Play Console, crie um novo app com o nome <strong>"Lixo no Dia"</strong>, preencha a descrição, envie os prints de tela e suba o arquivo <code>.aab</code>. A aprovação costuma levar de 1 a 3 dias úteis!
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900">
                <h3 className="font-extrabold text-base flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-700" />
                  O que a Google Play exige e o que já está pronto
                </h3>
                <p className="text-xs sm:text-sm text-amber-800 mt-1">
                  Confira os requisitos oficiais do Google Play Store:
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 text-xs">Manifest PWA Válido</span>
                      <p className="text-[11px] text-slate-600">ID, cores de tema (#059669) e orientação vertical.</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[10px]">PRONTO</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 text-xs">Ícones em Alta Resolução (192x192, 512x512)</span>
                      <p className="text-[11px] text-slate-600">Ícones gerados com fundo adaptativo (maskable) e padrão ecológico.</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[10px]">PRONTO</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 text-xs">Política de Privacidade & LGPD</span>
                      <p className="text-[11px] text-slate-600">Modal integrado com conformidade LGPD e dados municipais abertos.</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[10px]">PRONTO</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 text-xs">Conexão Segura HTTPS</span>
                      <p className="text-[11px] text-slate-600">Hospedagem segura com certificado SSL obrigatório.</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-bold text-[10px]">PRONTO</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-100 border border-slate-200">
                  <div className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full border-2 border-slate-400 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 text-xs">Conta no Google Play Console</span>
                      <p className="text-[11px] text-slate-600">Criar em play.google.com/console ($25 dólares taxa única do Google).</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-slate-300 text-slate-800 font-bold text-[10px]">SUA PARTE</span>
                </div>
              </div>

              {/* Package ID suggestion */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-600 font-medium">Identificador de Pacote Sugerido (Package Name):</span>
                  <button
                    onClick={() => handleCopy('com.lixonodia.app', 'package')}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    {copiedText === 'package' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText === 'package' ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
                <code className="text-xs font-mono font-bold text-emerald-900 block mt-1">com.lixonodia.app</code>
              </div>
            </div>
          )}
        </div>

        {/* Footer Modal Action */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            Dúvidas? Você pode usar como Web App hoje mesmo ou exportar o APK via PWABuilder.
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition"
          >
            Fechar Guia
          </button>
        </div>
      </div>
    </div>
  );
};
