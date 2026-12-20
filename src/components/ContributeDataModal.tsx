import React, { useState } from 'react';
import { Send, CheckCircle2, X, Building, Link2, FileText } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface ContributeDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ContributeDataModal: React.FC<ContributeDataModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const t = translations[lang];
  const [cityInput, setCityInput] = useState('');
  const [neighborhoodInput, setNeighborhoodInput] = useState('');
  const [sourceUrlInput, setSourceUrlInput] = useState('');
  const [scheduleNotes, setScheduleNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cityInput.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setCityInput('');
      setNeighborhoodInput('');
      setSourceUrlInput('');
      setScheduleNotes('');
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Building className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Sugerir / Cadastrar Nova Cidade</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center text-emerald-800 space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-base">Sugestão Enviada com Sucesso!</h4>
            <p className="text-xs text-slate-600 max-w-xs mx-auto">
              Nossa equipe entrará em contato com os portais oficiais da sua cidade para validar as rotas e incluir no sistema.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-xs">
            <p className="text-slate-500 leading-relaxed">
              Ajude a expandir a cobertura do Lixo no Dia! Envie o link do site da prefeitura ou o panfleto da coleta do seu bairro para que possamos auditar e cadastrar.
            </p>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Cidade e Estado:</label>
              <input
                type="text"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                placeholder="Ex: Santos - SP ou Salvador - BA"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Bairro ou Região:</label>
              <input
                type="text"
                value={neighborhoodInput}
                onChange={(e) => setNeighborhoodInput(e.target.value)}
                placeholder="Ex: Gonzaga, Ponta da Praia..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Link do Portal da Prefeitura / Concessionária (se souber):</label>
              <input
                type="url"
                value={sourceUrlInput}
                onChange={(e) => setSourceUrlInput(e.target.value)}
                placeholder="https://prefeitura.exemplo.gov.br/coleta"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Dias e Horários Conhecidos (opcional):</label>
              <textarea
                value={scheduleNotes}
                onChange={(e) => setScheduleNotes(e.target.value)}
                placeholder="Ex: O caminhão comum passa terças e quintas à noite, e o reciclável aos sábados pela manhã..."
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-slate-600 font-semibold hover:bg-slate-100 rounded-xl transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar Sugestão</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
