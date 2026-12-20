import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Star,
  MessageSquare,
  ThumbsUp,
  Filter,
  CheckCircle2,
  Sparkles,
  MapPin,
  Send,
  Heart,
  HelpCircle,
  Clock,
  Lightbulb,
  ShieldCheck,
  ChevronDown,
  X,
} from 'lucide-react';
import { AppReview, ReviewCategory, CityData, NeighborhoodData } from '../types';

interface ReviewsAndFeedbackProps {
  reviews: AppReview[];
  onAddReview: (review: AppReview) => void;
  onLikeReview: (reviewId: string) => void;
  selectedCity: CityData;
  selectedNeighborhood: NeighborhoodData | null;
}

export const ReviewsAndFeedback: React.FC<ReviewsAndFeedbackProps> = ({
  reviews,
  onAddReview,
  onLikeReview,
  selectedCity,
  selectedNeighborhood,
}) => {
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [category, setCategory] = useState<ReviewCategory>('sugestao');
  const [citizenName, setCitizenName] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [neighborhoodInput, setNeighborhoodInput] = useState<string>(
    selectedNeighborhood ? selectedNeighborhood.name : ''
  );
  const [comment, setComment] = useState<string>('');
  const [wouldRecommend, setWouldRecommend] = useState<boolean>(true);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Filters State
  const [activeFilter, setActiveFilter] = useState<'all' | 'my_neighborhood' | '5stars' | 'sugestao' | 'elogio' | 'horarios' | 'usabilidade'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'helpful'>('recent');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const LIKED_REVIEWS_KEY = 'lixono_dia_liked_reviews_v1';
  const submitTimerRef = useRef<number | null>(null);

  // Sync neighborhood input whenever the user selects another neighborhood
  useEffect(() => {
    setNeighborhoodInput(selectedNeighborhood ? selectedNeighborhood.name : '');
  }, [selectedNeighborhood]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  // Persisted liked tracking
  const [likedReviews, setLikedReviews] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(LIKED_REVIEWS_KEY);
      if (raw) return new Set(JSON.parse(raw) as string[]);
    } catch {}
    return new Set();
  });

  // Metrics calculations
  const totalReviews = reviews.length;
  const averageRating = useMemo(() => {
    if (totalReviews === 0) return '0.0';
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / totalReviews).toFixed(1);
  }, [reviews, totalReviews]);

  const recommendPercent = useMemo(() => {
    if (totalReviews === 0) return 0;
    const recs = reviews.filter((r) => r.wouldRecommend).length;
    return Math.round((recs / totalReviews) * 100);
  }, [reviews, totalReviews]);

  const starCounts = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
      counts[star] = (counts[star] || 0) + 1;
    });
    return counts;
  }, [reviews]);

  // Labels for rating stars
  const getRatingLabel = (val: number) => {
    switch (val) {
      case 5:
        return 'Excelente / Perfeito!';
      case 4:
        return 'Muito Bom!';
      case 3:
        return 'Bom / Satisfatório';
      case 2:
        return 'Regular / Precisa Melhorar';
      case 1:
        return 'Ruim / Insatisfeito';
      default:
        return '';
    }
  };

  const getCategoryBadge = (cat: ReviewCategory) => {
    switch (cat) {
      case 'sugestao':
        return {
          label: 'Sugestão de Melhoria',
          bg: 'bg-amber-100 text-amber-900 border-amber-300',
          icon: Lightbulb,
        };
      case 'elogio':
        return {
          label: 'Elogio aos Serviços',
          bg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          icon: Heart,
        };
      case 'horarios':
        return {
          label: 'Dias e Horários da Coleta',
          bg: 'bg-blue-100 text-blue-900 border-blue-300',
          icon: Clock,
        };
      case 'usabilidade':
        return {
          label: 'Facilidade do Aplicativo',
          bg: 'bg-purple-100 text-purple-900 border-purple-300',
          icon: Sparkles,
        };
      default:
        return {
          label: 'Opinião Geral',
          bg: 'bg-slate-100 text-slate-800 border-slate-300',
          icon: MessageSquare,
        };
    }
  };

  // Handle submit review
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || comment.trim().length < 8) {
      setErrorMessage('Por favor, escreva um comentário com pelo menos 8 caracteres para entendermos sua opinião.');
      return;
    }

    const currentNbName = neighborhoodInput.trim() || (selectedNeighborhood ? selectedNeighborhood.name : 'Banqueta');
    const finalName = isAnonymous ? 'Morador Anônimo' : citizenName.trim() || 'Morador Local';

    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newRev: AppReview = {
      id: `rev-${Date.now()}`,
      citizenName: finalName,
      neighborhood: currentNbName,
      cityId: selectedCity.id,
      cityName: selectedCity.name,
      rating,
      category,
      comment: comment.trim(),
      wouldRecommend,
      createdAt: formattedDate,
      helpfulCount: 0,
      verifiedCitizen: true,
    };

    onAddReview(newRev);
    setFormSubmitted(true);
    setErrorMessage('');

    // Reset after submission
    if (submitTimerRef.current) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      setComment('');
      setCitizenName('');
      setShowForm(false);
      setFormSubmitted(false);
    }, 2500);
  };

  const handleLike = (id: string) => {
    if (likedReviews.has(id)) return;
    setLikedReviews((prev) => {
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem(LIKED_REVIEWS_KEY, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
    onLikeReview(id);
  };

  const normText = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  // Filtered & Sorted list
  const filteredReviews = useMemo(() => {
    return reviews
      .filter((rev) => {
        // Filter by active category / view
        if (activeFilter === 'my_neighborhood') {
          if (!selectedNeighborhood) return true;
          const nbRev = normText(rev.neighborhood);
          const nbSel = normText(selectedNeighborhood.name);
          const nbSelShort = nbSel.split('(')[0].trim();
          return nbRev.includes(nbSelShort) || nbSel.includes(nbRev);
        }
        if (activeFilter === '5stars') {
          return rev.rating === 5;
        }
        if (
          activeFilter === 'sugestao' ||
          activeFilter === 'elogio' ||
          activeFilter === 'horarios' ||
          activeFilter === 'usabilidade'
        ) {
          return rev.category === activeFilter;
        }
        return true;
      })
      .filter((rev) => {
        // Filter by search query
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          rev.citizenName.toLowerCase().includes(q) ||
          rev.neighborhood.toLowerCase().includes(q) ||
          rev.comment.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'helpful') {
          return b.helpfulCount - a.helpfulCount;
        }
        // recent by id / date
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [reviews, activeFilter, searchQuery, sortBy, selectedNeighborhood]);

  return (
    <div className="space-y-6">
      {/* Top Banner: Grátis & Aberto a Todos os Moradores */}
      <section className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-emerald-100 text-xs font-bold uppercase tracking-wider border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Espaço Aberto & 100% Gratuito</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Avaliações e Opinião dos Moradores
            </h1>
            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
              Ajude a melhorar o aplicativo e a limpeza do seu bairro! Deixe sua nota de 1 a 5 estrelas, compartilhe
              sugestões e conte se o caminhão está passando nos horários certos na sua rua.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => {
                setShowForm((prev) => !prev);
                setFormSubmitted(false);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold rounded-2xl shadow-md transition-all active:scale-95 text-sm sm:text-base"
            >
              <Star className="w-5 h-5 fill-slate-950 text-slate-950" />
              <span>{showForm ? 'Fechar Formulário' : 'Avaliar o Aplicativo'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Form Card (Expandable) */}
      {showForm && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border-2 border-emerald-500 transition-all animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
                <Star className="w-5 h-5 fill-emerald-600 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">Deixe sua Avaliação e Comentário</h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Totalmente gratuito. Sua mensagem ajuda a melhorar o aplicativo para toda a cidade.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(false)}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {formSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Avaliação Enviada com Sucesso!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Muito obrigado por sua colaboração. Seu comentário já está publicado e nos ajuda a aprimorar o serviço
                para você e seus vizinhos!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
                  {errorMessage}
                </div>
              )}

              {/* 1. Escolha de Estrelas */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-800">
                  1. Qual é a sua nota para o aplicativo e o serviço de informações?
                </label>
                <div className="flex items-center gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform hover:scale-125 focus:outline-none"
                        aria-label={`${star} estrelas`}
                      >
                        <Star
                          className={`w-8 h-8 sm:w-10 sm:h-10 transition-colors ${
                            active ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-sm sm:text-base font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                    {getRatingLabel(hoverRating || rating)}
                  </span>
                </div>
              </div>

              {/* 2. Categoria da Avaliação */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-slate-800">
                  2. Sobre o que você deseja comentar principalmente?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(
                    [
                      { id: 'sugestao', label: 'Sugestão de Melhoria', icon: Lightbulb },
                      { id: 'horarios', label: 'Dias e Horários da Coleta', icon: Clock },
                      { id: 'elogio', label: 'Elogio aos Coletores', icon: Heart },
                      { id: 'usabilidade', label: 'Facilidade do Aplicativo', icon: Sparkles },
                    ] as const
                  ).map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`flex items-center gap-2 p-3 rounded-2xl border text-xs sm:text-sm font-semibold text-left transition-all ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                        <span className="truncate">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Dados do Morador e Bairro */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="citizen-name" className="text-sm font-bold text-slate-800">
                      Seu Nome ou Apelido
                    </label>
                    <label className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>Avaliar como anônimo</span>
                    </label>
                  </div>
                  <input
                    id="citizen-name"
                    type="text"
                    disabled={isAnonymous}
                    value={isAnonymous ? 'Morador Anônimo' : citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    placeholder="Ex: João da Banqueta, Dona Maria, etc."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:bg-slate-100 disabled:text-slate-400"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="neighborhood-input" className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span>Seu Bairro em {selectedCity.name}</span>
                  </label>
                  <input
                    id="neighborhood-input"
                    type="text"
                    value={neighborhoodInput}
                    onChange={(e) => setNeighborhoodInput(e.target.value)}
                    placeholder="Ex: Banqueta, Japuíba, Frade, Centro..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* 4. Comentário Aberto */}
              <div className="space-y-2">
                <label htmlFor="comment-text" className="block text-sm font-bold text-slate-800">
                  4. Escreva seu comentário, crítica ou sugestão de melhoria:
                </label>
                <textarea
                  id="comment-text"
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Conte o que achou dos dias da coleta na sua rua, o que podemos adicionar no aplicativo ou um elogio para a equipe..."
                  className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <span className="text-xs text-slate-500">Mínimo de 8 caracteres. Seja construtivo e respeitoso.</span>
              </div>

              {/* 5. Recomendação para vizinhos */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-sm font-bold text-emerald-950">
                  Você recomendaria este aplicativo gratuito para seus vizinhos?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWouldRecommend(true)}
                    className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      wouldRecommend
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    👍 Sim, recomendo
                  </button>
                  <button
                    type="button"
                    onClick={() => setWouldRecommend(false)}
                    className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      !wouldRecommend
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    👎 Não
                  </button>
                </div>
              </div>

              {/* Botão Enviar */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-md transition-all active:scale-95 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Publicar Avaliação Gratuita</span>
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Metrics & Rating Summary Card */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Main Average Score */}
          <div className="md:col-span-4 text-center md:text-left flex flex-col items-center md:items-start justify-center p-4 border-b md:border-b-0 md:border-r border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Satisfação dos Cidadãos
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tight">
                {averageRating}
              </span>
              <span className="text-xl font-bold text-slate-400">/ 5.0</span>
            </div>
            <div className="flex items-center gap-1 my-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.round(Number(averageRating))
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs font-medium text-slate-600">
              {totalReviews === 0 ? (
                'Ainda não há avaliações enviadas'
              ) : (
                <>Baseado em <strong>{totalReviews} {totalReviews === 1 ? 'avaliação' : 'avaliações'}</strong> de moradores</>
              )}
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {totalReviews === 0
                  ? 'Seja o primeiro morador a avaliar'
                  : `${recommendPercent}% dos moradores recomendam`}
              </span>
            </div>
          </div>

          {/* Breakdown bars */}
          <div className="md:col-span-8 space-y-2">
            {[5, 4, 3, 2, 1].map((s) => {
              const count = starCounts[s as 1 | 2 | 3 | 4 | 5] || 0;
              const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
              return (
                <div key={s} className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-700">
                  <div className="flex items-center gap-1 w-12 shrink-0">
                    <span>{s}</span>
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-yellow-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-12 text-right text-slate-500 font-mono text-xs">{count} ({pct}%)</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs sm:text-sm">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeFilter === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Todas ({reviews.length})
          </button>
          {selectedNeighborhood && (
            <button
              onClick={() => setActiveFilter('my_neighborhood')}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                activeFilter === 'my_neighborhood'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{selectedNeighborhood.name}</span>
            </button>
          )}
          <button
            onClick={() => setActiveFilter('5stars')}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
              activeFilter === '5stars'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Star className="w-3 h-3 fill-current" />
            <span>5 Estrelas</span>
          </button>
          <button
            onClick={() => setActiveFilter('sugestao')}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeFilter === 'sugestao'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Sugestões
          </button>
          <button
            onClick={() => setActiveFilter('elogio')}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeFilter === 'elogio'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Elogios
          </button>
          <button
            onClick={() => setActiveFilter('horarios')}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeFilter === 'horarios'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Horários
          </button>
          <button
            onClick={() => setActiveFilter('usabilidade')}
            className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeFilter === 'usabilidade'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            Usabilidade
          </button>
        </div>

        {/* Sort selector & Search */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por palavra ou bairro..."
            className="px-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-emerald-500 w-full sm:w-52"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'recent' | 'helpful')}
            className="px-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 shrink-0"
          >
            <option value="recent">Mais Recentes</option>
            <option value="helpful">Mais Úteis</option>
          </select>
        </div>
      </section>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">Nenhuma avaliação encontrada com estes filtros</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              Seja o primeiro a avaliar ou mude o filtro para visualizar mais opiniões de outros bairros.
            </p>
            <button
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-emerald-50 text-emerald-800 rounded-xl font-bold text-xs hover:bg-emerald-100"
            >
              Ver todas as avaliações
            </button>
          </div>
        ) : (
          filteredReviews.map((rev) => {
            const badge = getCategoryBadge(rev.category);
            const BadgeIcon = badge.icon;
            const isLiked = likedReviews.has(rev.id);

            return (
              <article
                key={rev.id}
                className="bg-white rounded-3xl p-5 sm:p-6 shadow-xs border border-slate-200 hover:border-slate-300 transition-all space-y-4"
              >
                {/* Header: Citizen, neighborhood, rating & category */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center text-base shrink-0 shadow-2xs">
                      {rev.citizenName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-sm sm:text-base">
                          {rev.citizenName}
                        </span>
                        {rev.verifiedCitizen && (
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200"
                            title="Morador com localização conferida"
                          >
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            <span>Morador</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="flex items-center gap-1 font-medium text-slate-700">
                          <MapPin className="w-3 h-3 text-emerald-600" />
                          <span>{rev.neighborhood}</span>
                        </span>
                        <span>•</span>
                        <span>{rev.cityName}</span>
                        <span>•</span>
                        <span>{rev.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {/* Stars */}
                    <div className="flex items-center gap-0.5 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= rev.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Category Badge */}
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border ${badge.bg}`}
                    >
                      <BadgeIcon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{badge.label}</span>
                    </span>
                  </div>
                </div>

                {/* Comment Text */}
                <p className="text-slate-800 text-sm sm:text-base leading-relaxed pl-1">
                  "{rev.comment}"
                </p>

                {/* Footer bar: Recommendation badge + Helpful button */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    {rev.wouldRecommend && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Recomenda este app gratuito para os vizinhos</span>
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleLike(rev.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all ${
                      isLiked
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? 'fill-emerald-700 text-emerald-700' : ''}`} />
                    <span>Útil</span>
                    <span className="font-mono">({rev.helpfulCount})</span>
                  </button>
                </div>

                {/* Developer / Official Admin Reply if present */}
                {rev.adminReply && (
                  <div className="mt-3 p-4 rounded-2xl bg-slate-50 border-l-4 border-emerald-600 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        <span>{rev.adminReply.authorName}</span>
                      </span>
                      <span className="text-slate-400 font-mono text-[11px]">
                        {rev.adminReply.repliedAt}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-normal">
                      {rev.adminReply.message}
                    </p>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
