import React, { useState, useEffect } from 'react';
import { Shield, Lock, FileText, CheckCircle2, Copy, X, Trash2, ExternalLink, AlertCircle } from 'lucide-react';
import { Language } from '../types';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
  initialTab?: 'privacy' | 'terms' | 'deletion';
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy',
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'deletion'>(initialTab);
  const [copied, setCopied] = useState(false);
  const [clearSuccess, setClearSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleCopyPolicyUrl = () => {
    const url = window.location.origin + '#politica-privacidade';
    const finish = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(finish).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = url;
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
      ta.value = url;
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

  const handleClearUserData = () => {
    const keysToRemove = [
      'lixono_dia_cities_v6',
      'lixono_dia_alerts_v6',
      'lixono_dia_reports_v7',
      'lixono_dia_reviews_v2',
      'lixono_dia_liked_reviews_v1',
      'lixono_dia_notif_prefs',
      // Legacy cleanup
      'lixono_dia_reports_v6',
      'lixono_dia_reviews_v1',
      'lixo_no_dia_cities',
      'lixo_no_dia_alerts',
      'lixo_no_dia_reports',
      'lixo_no_dia_notifications',
    ];
    keysToRemove.forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {}
    });
    setClearSuccess(true);
    setTimeout(() => {
      setClearSuccess(false);
      window.location.reload();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Segurança, Privacidade & LGPD
              </h2>
              <p className="text-xs text-slate-500">
                Conformidade com a Google Play Store e Lei Geral de Proteção de Dados (Lei 13.709/2018)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-xl transition"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex border-b border-slate-200 bg-white px-5 sm:px-6 gap-3 text-xs sm:text-sm font-semibold">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`py-3.5 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'privacy'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Política de Privacidade</span>
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            className={`py-3.5 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'terms'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Termos de Uso</span>
          </button>
          <button
            onClick={() => setActiveTab('deletion')}
            className={`py-3.5 border-b-2 transition flex items-center gap-2 ${
              activeTab === 'deletion'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            <span>Exclusão de Dados</span>
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 text-emerald-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="font-medium text-xs">
                    URL oficial para o formulário de Privacidade no Google Play Console:
                  </span>
                </div>
                <button
                  onClick={handleCopyPolicyUrl}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copiado!' : 'Copiar Link'}</span>
                </button>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">1. Informações Gerais</h3>
                <p>
                  O aplicativo <strong>Lixo no Dia</strong> (desenvolvido sob o identificador{' '}
                  <code>com.lixonodia.app</code>) tem como único propósito informar aos cidadãos
                  os horários, dias e rotas de coleta de resíduos comuns, recicláveis e especiais em suas cidades.
                  Esta Política de Privacidade descreve de forma transparente o tratamento de dados pessoais em
                  conformidade com a <strong>LGPD (Lei nº 13.709/2018)</strong> e as Diretrizes do Usuário da{' '}
                  <strong>Google Play Store</strong>.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">2. Dados Coletados e Finalidade</h3>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Geolocalização (Opcional):</strong> Utilizada exclusivamente após permissão expressa
                    do usuário no dispositivo para preencher automaticamente o bairro e CEP mais próximo. A coordenada
                    não é rastreada em segundo plano e não é transmitida para servidores de telemetria externa.
                  </li>
                  <li>
                    <strong>Endereço e Bairro Selecionados:</strong> Armazenados apenas na memória local do seu
                    navegador ou aplicativo (LocalStorage) para preservar sua visualização em acessos futuros.
                  </li>
                  <li>
                    <strong>Relatos de Omissão de Coleta (Caminhão Não Passou):</strong> Relatos cadastrados pela
                    comunidade contêm apenas data, tipo de resíduo e descrição básica, sem identificação de CPF, RG
                    ou dados sensíveis do morador.
                  </li>
                  <li>
                    <strong>Sem Coleta de Informações Financeiras ou Contas:</strong> O aplicativo é 100% gratuito e não
                    exige número de cartão, criação de perfil obrigatório ou documentos.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">3. Segurança dos Dados (Data Safety)</h3>
                <p>
                  Todas as comunicações entre o aplicativo e os serviços em nuvem utilizam tráfego criptografado{' '}
                  <strong>HTTPS / TLS 1.3</strong>. O aplicativo não comercializa, não aluga e não compartilha dados
                  com anunciantes terceiros.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">4. Fontes Oficiais de Dados</h3>
                <p>
                  Os dados de cronograma são consolidados a partir de fontes públicas municipais (Prefeituras,
                  concessionárias de limpeza urbana e secretarias de meio ambiente), respeitando a{' '}
                  <strong>Lei de Acesso à Informação (Lei nº 12.527/2011)</strong>. O aplicativo é independente e não
                  substitui os canais oficiais de emergência (156).
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">5. Contato do Encarregado (DPO)</h3>
                <p>
                  Para dúvidas sobre privacidade, retificação ou exclusão de registros, entre em contato através do
                  e-mail de suporte registrado no Google Play Console.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">1. Aceitação dos Termos</h3>
                <p>
                  Ao utilizar o aplicativo <strong>Lixo no Dia</strong>, o usuário declara concordar com estes Termos de
                  Uso. O objetivo do serviço é fins informativos e cívicos de utilidade pública.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">2. Responsabilidade sobre Horários</h3>
                <p>
                  A realização da coleta é de competência exclusiva dos municípios e das empresas terceirizadas
                  contratadas pelas prefeituras. Chuvas extremas, obras viárias ou manutenções na frota podem alterar os
                  horários habituais. Sempre que houver divergência, confirme no canal 156 da sua prefeitura.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">3. Uso Responsável do Relato Comunitário</h3>
                <p>
                  A função "O Caminhão Não Passou" deve ser usada com responsabilidade civil. Não é permitido enviar
                  mensagens ofensivas, falsas comunicações de serviço público ou dados de terceiros.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">4. Propriedade Intelectual</h3>
                <p>
                  A marca Lixo no Dia, logomarca, design e código-fonte são protegidos pela legislação de direitos autorais.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'deletion' && (
            <div className="space-y-4">
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-amber-900 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>Direito de Exclusão de Dados (Google Play & LGPD)</span>
                </div>
                <p className="text-xs leading-relaxed">
                  Conforme a nova exigência do Google Play Console para 2024 e o Artigo 18 da LGPD, os usuários têm o
                  direito de solicitar e executar a exclusão total e imediata de todos os seus dados armazenados pelo aplicativo.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-900 text-sm">Limpar Meus Dados Locais Agora</h4>
                <p className="text-xs text-slate-600">
                  Esta ação remove do seu dispositivo todos os endereços salvos, preferências de notificações, bairros
                  favoritos e relatórios pendentes.
                </p>
                <button
                  onClick={handleClearUserData}
                  disabled={clearSuccess}
                  className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white font-bold text-xs rounded-xl hover:bg-red-700 active:scale-95 transition disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{clearSuccess ? 'Dados apagados com sucesso!' : 'Apagar Todos os Meus Dados do Dispositivo'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500">Última atualização: Outubro de 2026</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-slate-800 transition"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
