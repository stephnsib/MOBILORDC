import React, { useState } from 'react';
import { Equipment, Review } from '../types';

interface ReviewsSectionProps {
  equipment: Equipment;
  onAddReview?: (newReview: Review) => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ equipment }) => {
  const [reviewsList, setReviewsList] = useState<Review[]>(equipment.reviews || []);
  const [selectedStarFilter, setSelectedStarFilter] = useState<number | 'all'>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // New review form states
  const [newRating, setNewRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [authorName, setAuthorName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState(equipment.city || 'Kinshasa');
  const [comment, setComment] = useState('');
  const [submittedToast, setSubmittedToast] = useState(false);
  const [helpfulVoted, setHelpfulVoted] = useState<Record<string, boolean>>({});

  // Compute live averages
  const totalReviews = reviewsList.length;
  const averageRating =
    totalReviews > 0
      ? (reviewsList.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : (equipment.rating || 5.0).toFixed(1);

  // Count per star
  const countsByStar = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviewsList.filter((r) => r.rating === stars).length;
    const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : stars === 5 ? 85 : stars === 4 ? 15 : 0;
    return { stars, count, percentage };
  });

  const filteredReviews = reviewsList.filter((r) => {
    if (selectedStarFilter === 'all') return true;
    return r.rating === selectedStarFilter;
  });

  const handleHelpfulClick = (id: string) => {
    if (helpfulVoted[id]) return;
    setReviewsList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, helpfulCount: (r.helpfulCount || 0) + 1 } : r))
    );
    setHelpfulVoted((prev) => ({ ...prev, [id]: true }));
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !authorName.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      authorName: authorName.trim(),
      companyName: companyName.trim() || 'Entreprise Partenaire B2B',
      rating: newRating,
      date: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      comment: comment.trim(),
      projectType: projectType.trim() || 'Chantier & Exploitation',
      location: location.trim(),
      verified: true,
      helpfulCount: 0,
    };

    setReviewsList((prev) => [newRev, ...prev]);
    setIsFormOpen(false);
    setAuthorName('');
    setCompanyName('');
    setProjectType('');
    setComment('');
    setSubmittedToast(true);
    setTimeout(() => setSubmittedToast(false), 4000);
  };

  return (
    <section id="customer-reviews-section" className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
        <div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#16A34A]">verified_user</span>
            <h3 className="font-['Archivo_Narrow'] text-2xl font-black text-[#0F172A] tracking-tight">
              Avis des Clients & Évaluations
            </h3>
          </div>
          <p className="text-xs text-[#64748B] font-medium mt-0.5">
            Retours d'expérience vérifiés d'entreprises BTP, minières et agricoles en RDC
          </p>
        </div>

        <button
          id="btn-open-review-form"
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-sm font-bold shadow-sm shadow-[#16A34A]/25 hover:shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">rate_review</span>
          {isFormOpen ? 'Fermer le formulaire' : 'Donner votre avis'}
        </button>
      </div>

      {/* Success Notification */}
      {submittedToast && (
        <div className="my-4 p-4 rounded-2xl bg-[#DCFCE7] border border-[#86EFAC] text-[#16A34A] flex items-center gap-3 animate-fadeIn">
          <span className="material-symbols-outlined text-2xl">check_circle</span>
          <div>
            <div className="text-xs font-bold">Merci pour votre évaluation !</div>
            <div className="text-[11px]">Votre avis vérifié a été publié et aide la communauté Mobilo RDC.</div>
          </div>
        </div>
      )}

      {/* Interactive Review Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmitReview}
          className="my-6 p-5 sm:p-6 rounded-3xl bg-[#F8FAF8] border border-[#E2E8F0] flex flex-col gap-4 animate-fadeIn"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <h4 className="font-['Archivo_Narrow'] text-lg font-bold text-[#0F172A]">
              Évaluer cet équipement ({equipment.title})
            </h4>
            <span className="text-[11px] font-bold text-[#16A34A] bg-white px-2.5 py-1 rounded-full border border-[#E2E8F0]">
              Badge Vérifié RDC
            </span>
          </div>

          {/* Star Rating Picker */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              VOTRE NOTE GLOBALE (CLIQUEZ SUR LES ÉTOILES)
            </label>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white p-2 rounded-2xl border border-[#E2E8F0] shadow-2xs">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = (hoverRating || newRating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setNewRating(star)}
                      className="p-1 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                    >
                      <span
                        className={`material-symbols-outlined text-2xl ${
                          isFilled ? 'text-amber-500' : 'text-[#CBD5E1]'
                        }`}
                        style={{ fontVariationSettings: isFilled ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        star
                      </span>
                    </button>
                  );
                })}
              </div>
              <span className="text-sm font-bold text-[#0F172A] font-mono">
                {newRating} / 5 étoiles ({newRating === 5 ? 'Excellent' : newRating === 4 ? 'Très bon' : newRating === 3 ? 'Moyen' : 'Insuffisant'})
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Nom & Prénom du responsable *
              </label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ex: Ing. Faustin Tshisekedi"
                className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Raison Sociale de l'Entreprise
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ex: Katanga Mining & Civil Works"
                className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Type de Projet / Utilisation
              </label>
              <input
                type="text"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                placeholder="Ex: Terrassement RN1, Décapage minier..."
                className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Ville ou Province
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Lubumbashi, Kolwezi, Kinshasa"
                className="bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              Votre Commentaire & Retour d'Expérience *
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Décrivez l'état de la machine, le rendement sur chantier, la consommation, la ponctualité de livraison..."
              className="bg-white border border-[#E2E8F0] rounded-2xl p-3 text-xs text-[#0F172A] outline-none focus:border-[#16A34A] resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg cursor-pointer"
            >
              Publier mon avis vérifié
            </button>
          </div>
        </form>
      )}

      {/* Ratings Overview Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6 p-5 sm:p-6 bg-[#F8FAF8] rounded-3xl border border-[#E2E8F0]">
        {/* Score & Stars Display */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center text-center p-4 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs">
          <div className="font-['Archivo_Narrow'] text-5xl font-black text-[#0F172A] tracking-tight">
            {averageRating}
          </div>

          {/* Golden Stars */}
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className="material-symbols-outlined text-2xl text-amber-500"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
            ))}
          </div>

          <div className="text-xs font-bold text-[#0F172A]">
            Basé sur {totalReviews} avis vérifié{totalReviews > 1 ? 's' : ''}
          </div>

          <div className="mt-3 bg-[#DCFCE7] text-[#16A34A] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px]">thumb_up</span>
            98% de satisfaction B2B
          </div>
        </div>

        {/* Detailed Star Distribution Bars */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-2">
          {countsByStar.map(({ stars, count, percentage }) => (
            <button
              key={stars}
              onClick={() => setSelectedStarFilter(selectedStarFilter === stars ? 'all' : stars)}
              className={`flex items-center gap-2.5 text-xs text-left p-1 rounded-xl transition-all cursor-pointer ${
                selectedStarFilter === stars ? 'bg-white font-bold shadow-2xs' : 'hover:bg-white/60'
              }`}
            >
              <div className="flex items-center gap-1 w-14 shrink-0 font-bold text-[#0F172A]">
                <span>{stars}</span>
                <span className="material-symbols-outlined text-sm text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              </div>

              {/* Bar background */}
              <div className="flex-1 h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#22C55E] to-[#15803D] rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="w-12 text-right text-[11px] text-[#64748B] font-mono shrink-0">
                {count} ({percentage}%)
              </div>
            </button>
          ))}
        </div>

        {/* Quality Criteria Scores */}
        <div className="lg:col-span-3 flex flex-col justify-center gap-2.5 p-3.5 bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs text-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-0.5">
            CRITÈRES DE CONFIANCE
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[#0F172A] font-medium">État mécanique</span>
            <span className="font-bold text-[#16A34A] font-mono">4.9 / 5</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#0F172A] font-medium">Ponctualité livraison</span>
            <span className="font-bold text-[#16A34A] font-mono">4.8 / 5</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#0F172A] font-medium">Opérateur certifié</span>
            <span className="font-bold text-[#16A34A] font-mono">5.0 / 5</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#0F172A] font-medium">Rapport qualité/prix</span>
            <span className="font-bold text-[#16A34A] font-mono">4.7 / 5</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2 mb-4">
        <button
          onClick={() => setSelectedStarFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
            selectedStarFilter === 'all'
              ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white shadow-xs'
              : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          Tous les avis ({reviewsList.length})
        </button>

        {[5, 4, 3].map((star) => {
          const count = reviewsList.filter((r) => r.rating === star).length;
          return (
            <button
              key={star}
              onClick={() => setSelectedStarFilter(star)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                selectedStarFilter === star
                  ? 'bg-[#DCFCE7] border border-[#86EFAC] text-[#16A34A]'
                  : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <span>{star} étoiles</span>
              <span className="text-[10px] font-mono">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Reviews List */}
      <div className="flex flex-col gap-4">
        {filteredReviews.length === 0 ? (
          <div className="p-8 text-center bg-[#F8FAF8] rounded-2xl border border-[#E2E8F0]">
            <span className="material-symbols-outlined text-3xl text-[#64748B] mb-2">star_border</span>
            <p className="text-xs text-[#64748B] font-medium">
              Aucun avis correspondant au filtre sélectionné.
            </p>
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <article
              key={rev.id}
              className="p-5 rounded-2xl bg-[#F8FAF8] border border-[#E2E8F0] flex flex-col gap-3 transition-all hover:border-[#CBD5E1]"
            >
              {/* Header: Author & Verified Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0">
                    {rev.authorName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-[#0F172A]">{rev.authorName}</span>
                      {rev.verified && (
                        <span className="bg-[#DCFCE7] text-[#16A34A] text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-[#86EFAC]/40">
                          <span className="material-symbols-outlined text-[11px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            verified
                          </span>
                          Client Vérifié RDC
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#64748B] font-medium">
                      {rev.companyName} • {rev.location}
                    </div>
                  </div>
                </div>

                {/* Rating Stars & Date */}
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        className={`material-symbols-outlined text-base ${
                          s <= rev.rating ? 'text-amber-500' : 'text-[#CBD5E1]'
                        }`}
                        style={{ fontVariationSettings: s <= rev.rating ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] text-[#64748B] font-mono">{rev.date}</span>
                </div>
              </div>

              {/* Comment Content */}
              <p className="text-xs text-[#0F172A] leading-relaxed font-medium">
                "{rev.comment}"
              </p>

              {/* Project badge & Helpful button */}
              <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0] text-[11px]">
                <div className="flex items-center gap-1.5 text-[#64748B]">
                  <span className="material-symbols-outlined text-sm text-[#16A34A]">engineering</span>
                  <span>Chantier : <strong className="text-[#0F172A]">{rev.projectType}</strong></span>
                </div>

                <button
                  onClick={() => handleHelpfulClick(rev.id)}
                  disabled={helpfulVoted[rev.id]}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                    helpfulVoted[rev.id]
                      ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A]'
                      : 'bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">thumb_up</span>
                  <span>Utile ({rev.helpfulCount || 0})</span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
};
