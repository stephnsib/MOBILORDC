import React, { useState } from 'react';
import { Equipment } from '../types';
import { ReviewsSection } from './ReviewsSection';
import { CostEstimator } from './CostEstimator';
import { useLanguage } from '../context/LanguageContext';

interface EquipmentDetailScreenProps {
  equipment: Equipment;
  onBack: () => void;
  onBook: (equipment: Equipment, startDate: string, endDate: string, days: number, total: number) => void;
  onOpenChat: (equipment: Equipment) => void;
  onOpenFocalPoint?: (equipment: Equipment) => void;
}

export const EquipmentDetailScreen: React.FC<EquipmentDetailScreenProps> = ({
  equipment,
  onBack,
  onBook,
  onOpenChat,
  onOpenFocalPoint,
}) => {
  const { t } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedStartDay, setSelectedStartDay] = useState(12);
  const [selectedEndDay, setSelectedEndDay] = useState(15);
  const [withOperator, setWithOperator] = useState(true);
  const [showShareToast, setShowShareToast] = useState(false);

  // Month calendar calculation
  const daysInMonth = [
    { day: 1, available: false },
    { day: 2, available: false },
    { day: 3, available: false },
    { day: 4, available: false },
    { day: 5, available: false },
    { day: 6, available: false },
    { day: 7, available: false },
    { day: 8, available: false },
    { day: 9, available: false },
    { day: 10, available: true },
    { day: 11, available: true },
    { day: 12, available: true },
    { day: 13, available: true },
    { day: 14, available: true },
    { day: 15, available: true },
    { day: 16, available: true },
    { day: 17, available: true },
    { day: 18, available: true },
    { day: 19, available: true },
    { day: 20, available: true },
    { day: 21, available: true },
    { day: 22, available: true },
    { day: 23, available: true },
    { day: 24, available: true },
    { day: 25, available: true },
    { day: 26, available: true },
    { day: 27, available: true },
    { day: 28, available: true },
    { day: 29, available: true },
    { day: 30, available: true },
    { day: 31, available: true },
  ];

  const handleDayClick = (day: number, available: boolean) => {
    if (!available) return;
    if (day < selectedStartDay) {
      setSelectedStartDay(day);
    } else if (day === selectedStartDay) {
      setSelectedEndDay(day + 1);
    } else {
      setSelectedEndDay(day);
    }
  };

  const calculatedDays = Math.max(1, selectedEndDay - selectedStartDay + 1);
  const rentalSubtotal = equipment.dailyRate * calculatedDays;
  const operatorFee = withOperator ? 50 * calculatedDays : 0;
  const logisticFee = 250;
  const totalHT = rentalSubtotal + logisticFee + operatorFee;

  const scrollToReviews = () => {
    const el = document.getElementById('customer-reviews-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('cost-estimator-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyFromEstimator = (params: { days: number; withOperator: boolean; estimatedTotal: number }) => {
    setWithOperator(params.withOperator);
    setSelectedEndDay(selectedStartDay + params.days - 1);
    const el = document.getElementById('btn-confirm-reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${equipment.title} - Mobilo RDC`,
        text: `Louez cet équipement ${equipment.title} à ${equipment.location} sur Mobilo RDC`,
        url: window.location.href,
      }).catch(() => {
        setShowShareToast(true);
        setTimeout(() => setShowShareToast(false), 3000);
      });
    } else {
      navigator.clipboard?.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#F8FAF8] pb-24 text-[#0F172A]">
      {/* Toast Notification */}
      {showShareToast && (
        <div className="fixed top-20 right-6 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 text-xs font-bold flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-[#22C55E] text-base">check_circle</span>
          <span>Lien de l'engin copié dans le presse-papier !</span>
        </div>
      )}

      {/* Top Floating Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0] px-4 md:px-6 h-16 flex items-center justify-between max-w-[1280px] mx-auto w-full">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs font-bold text-[#0F172A] hover:text-[#16A34A] transition-colors cursor-pointer bg-[#F8FAF8] hover:bg-[#DCFCE7] px-3 py-2 rounded-2xl border border-[#E2E8F0]"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>{t('details.backToCatalog', 'Retour au catalogue')}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={scrollToEstimator}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC] text-xs font-bold hover:bg-[#BBF7D0] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">calculate</span>
            <span>Calculateur Carburant</span>
          </button>

          <button
            onClick={handleShare}
            className="w-10 h-10 rounded-2xl bg-[#F8FAF8] hover:bg-[#DCFCE7] border border-[#E2E8F0] text-[#0F172A] hover:text-[#16A34A] flex items-center justify-center transition-colors cursor-pointer"
            title="Partager cette annonce"
          >
            <span className="material-symbols-outlined text-lg">share</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1280px] mx-auto px-4 md:px-6 pt-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column: Gallery, Main Details, Specs, Estimator & Reviews */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-6">
          {/* Gallery Carousel */}
          <div className="flex flex-col gap-3">
            <div className="relative w-full h-72 sm:h-96 md:h-[420px] rounded-3xl overflow-hidden bg-[#0F172A] border border-[#E2E8F0] shadow-sm group">
              <img
                src={equipment.images[activeImageIndex] || equipment.images[0]}
                alt={equipment.title}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
                {equipment.categoryLabel}
              </div>
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-mono px-3 py-1.5 rounded-full">
                Photo {activeImageIndex + 1} / {equipment.images.length}
              </div>
            </div>

            {/* Thumbnail selector */}
            {equipment.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                {equipment.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 h-14 rounded-2xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-[#16A34A] shadow-md ring-2 ring-[#16A34A]/30'
                        : 'border-[#E2E8F0] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Aperçu ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Key Badge Banner */}
          <section className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                {equipment.status === 'disponible' ? (
                  <span className="bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-[#86EFAC] font-mono flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse"></span>
                    {t('details.availableImmediate', 'DISPONIBLE IMMÉDIATEMENT')}
                  </span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-amber-200 font-mono">
                    EN MAINTENANCE
                  </span>
                )}

                <span className="text-xs text-[#64748B] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-[#16A34A]">location_on</span>
                  {equipment.location}
                </span>

                {/* Rating stars pill with click-to-scroll */}
                <button
                  onClick={scrollToReviews}
                  className="bg-[#F8FAF8] hover:bg-[#DCFCE7] text-[#0F172A] px-2.5 py-1 rounded-full border border-[#E2E8F0] hover:border-[#86EFAC] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Voir les avis clients"
                >
                  <div className="flex items-center text-amber-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className="material-symbols-outlined text-[13px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-[#0F172A]">{equipment.rating}</span>
                  <span className="text-[#64748B] text-[11px]">({equipment.reviewCount || 28} avis)</span>
                </button>
              </div>

              <h2 className="font-['Archivo_Narrow'] text-3xl md:text-4xl font-black text-[#0F172A] tracking-tight">
                {equipment.title}
              </h2>
              <p className="text-xs text-[#64748B] font-medium mt-0.5">{equipment.typeLabel} {equipment.year ? `• Année ${equipment.year}` : ''}</p>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <span className="font-['Archivo_Narrow'] text-3xl md:text-4xl font-black text-[#16A34A]">
                ${equipment.dailyRate.toLocaleString()}
              </span>
              <span className="text-xs text-[#64748B] font-medium">{t('details.pricePerDay', '/ jour (HT)')}</span>
            </div>
          </section>

          {/* Technical Specs Grid */}
          <section className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs">
            <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#16A34A]">settings_suggest</span>
              {t('details.specsTitle', 'Spécifications Techniques')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Spec Item 1 */}
              <div className="bg-[#F8FAF8] p-3.5 flex items-center gap-3 rounded-2xl border border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-[#E2E8F0] shrink-0 text-[#16A34A]">
                  <span className="material-symbols-outlined text-xl">settings</span>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                    {t('details.specEngine', 'MOTEUR')}
                  </span>
                  <span className="text-xs font-bold text-[#0F172A] truncate">{equipment.specs.engine}</span>
                </div>
              </div>

              {/* Spec Item 2 */}
              <div className="bg-[#F8FAF8] p-3.5 flex items-center gap-3 rounded-2xl border border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-[#E2E8F0] shrink-0 text-[#16A34A]">
                  <span className="material-symbols-outlined text-xl">weight</span>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                    {t('details.specWeight', 'POIDS')}
                  </span>
                  <span className="text-xs font-bold text-[#0F172A] truncate">{equipment.specs.weight}</span>
                </div>
              </div>

              {/* Spec Item 3 */}
              <div className="bg-[#F8FAF8] p-3.5 flex items-center gap-3 rounded-2xl border border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-[#E2E8F0] shrink-0 text-[#16A34A]">
                  <span className="material-symbols-outlined text-xl">local_gas_station</span>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                    {t('details.specFuel', 'CARBURANT')}
                  </span>
                  <span className="text-xs font-bold text-[#0F172A] truncate">{equipment.specs.fuel}</span>
                </div>
              </div>

              {/* Spec Item 4 */}
              <div className="bg-[#F8FAF8] p-3.5 flex items-center gap-3 rounded-2xl border border-[#E2E8F0]">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-[#E2E8F0] shrink-0 text-[#16A34A]">
                  <span className="material-symbols-outlined text-xl">straighten</span>
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] truncate">
                    {equipment.specs.maxDepthOrCapacityLabel}
                  </span>
                  <span className="text-xs font-bold text-[#0F172A] truncate">
                    {equipment.specs.maxDepthOrCapacity}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Description Section */}
          <section className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs">
            <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] mb-2">
              {t('details.description', 'Description & Conditions d’Utilisation')}
            </h3>
            <p className="text-sm text-[#64748B] leading-relaxed mb-4 font-medium">
              {equipment.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E2E8F0] text-xs text-[#0F172A]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#16A34A]">check_circle</span>
                <span>Contrôle technique des mines à jour (RDC)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#16A34A]">check_circle</span>
                <span>Livré avec réservoir plein (diesel)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#16A34A]">check_circle</span>
                <span>Télématique GPS intégrée & suivi d'heures</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#16A34A]">check_circle</span>
                <span>Support mécanicien d'astreinte 24/7</span>
              </div>
            </div>
          </section>

          {/* CALCULATEUR DE COÛT PRÉVISIONNEL & CARBURANT */}
          <CostEstimator
            equipment={equipment}
            initialDays={calculatedDays}
            initialWithOperator={withOperator}
            onApplyToBooking={handleApplyFromEstimator}
          />

          {/* Customer Reviews & Star Ratings Section */}
          <ReviewsSection equipment={equipment} />
        </div>

        {/* Right Column / Sticky Booking & Loueur Panel */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-4 mt-6 md:mt-0 sticky top-20 h-fit">
          {/* Booking Form Panel */}
          <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col gap-4">
            <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3 flex justify-between items-center">
              <span>{t('details.directBooking', 'Réservation Directe')}</span>
              <span className="text-xs font-bold text-[#16A34A] font-mono">{t('details.availableImmediate', 'Disponibilité Immédiate')}</span>
            </h3>

            {/* Dates Inputs */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {t('details.desiredDates', 'DATES SOUHAITÉES')}
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] text-sm">
                    calendar_month
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={`${selectedStartDay} Oct`}
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] text-[#0F172A] font-bold rounded-2xl pl-9 pr-2 py-2.5 text-xs outline-none"
                  />
                </div>
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] text-sm">
                    calendar_month
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={`${selectedEndDay} Oct`}
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] text-[#0F172A] font-bold rounded-2xl pl-9 pr-2 py-2.5 text-xs outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Availability Calendar */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  {t('details.availability', 'DISPONIBILITÉ')} (OCTOBRE)
                </label>
                <span className="text-[10px] text-[#64748B] font-medium">Cliquez pour modifier</span>
              </div>

              <div className="grid grid-cols-7 gap-1 bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                {/* Headers */}
                {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((dayLetter, i) => (
                  <div key={i} className="text-center text-[10px] font-bold text-[#64748B] pb-1">
                    {dayLetter}
                  </div>
                ))}

                {/* Empty days offset */}
                <div></div>
                <div></div>

                {/* Month Days */}
                {daysInMonth.slice(0, 19).map(({ day, available }) => {
                  const isSelectedStart = day === selectedStartDay;
                  const isSelectedEnd = day === selectedEndDay;
                  const isInRange = day >= selectedStartDay && day <= selectedEndDay;

                  let cellClass = "bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed";
                  if (isSelectedStart || isSelectedEnd) {
                    cellClass = "bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold shadow-xs cursor-pointer";
                  } else if (isInRange) {
                    cellClass = "bg-[#DCFCE7] text-[#16A34A] font-bold cursor-pointer";
                  } else if (available) {
                    cellClass = "bg-white text-[#16A34A] border border-[#86EFAC]/50 hover:bg-[#F0FDF4] cursor-pointer font-bold";
                  }

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleDayClick(day, available)}
                      className={`aspect-square flex items-center justify-center font-mono text-[11px] rounded-xl transition-all ${cellClass}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Operator Option Checkbox */}
            <label className="flex items-center gap-3 bg-[#F8FAF8] p-3.5 rounded-2xl border border-[#E2E8F0] cursor-pointer hover:border-[#16A34A]/40 transition-colors">
              <input
                type="checkbox"
                checked={withOperator}
                onChange={(e) => setWithOperator(e.target.checked)}
                className="w-4 h-4 rounded text-[#16A34A] focus:ring-[#16A34A] accent-[#16A34A]"
              />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-[#0F172A]">
                  {t('details.withOperator', 'Chauffeur / Opérateur certifié inclus')}
                </span>
                <span className="text-[11px] text-[#64748B]">Opérateur expérimenté (+50$/jour)</span>
              </div>
            </label>

            {/* Price Breakdown Summary */}
            <div className="bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0] flex flex-col gap-2">
              <div className="flex justify-between text-xs font-medium text-[#64748B]">
                <span>${equipment.dailyRate.toLocaleString()} × {calculatedDays} {t('details.days', 'jours')}</span>
                <span className="text-[#0F172A] font-bold">${rentalSubtotal.toLocaleString()}</span>
              </div>
              {withOperator && (
                <div className="flex justify-between text-xs font-medium text-[#64748B]">
                  <span>{t('details.withOperator', 'Opérateur')} ($50 × {calculatedDays}j)</span>
                  <span className="text-[#0F172A] font-bold">${operatorFee.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-xs font-medium text-[#64748B]">
                <span>{t('details.logisticFee', 'Frais logistiques & porte-char (est.)')}</span>
                <span className="text-[#0F172A] font-bold">${logisticFee.toLocaleString()}</span>
              </div>

              {/* Estimated Fuel indicator chip in sidebar */}
              <div className="mt-1 p-2.5 rounded-xl bg-[#DCFCE7]/60 border border-[#86EFAC]/60 flex items-center justify-between text-[11px]">
                <span className="text-[#15803D] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">local_gas_station</span>
                  Carburant est. ({calculatedDays * 8}h) :
                </span>
                <button
                  type="button"
                  onClick={scrollToEstimator}
                  className="font-bold text-[#16A34A] underline hover:text-[#15803D] cursor-pointer"
                >
                  Voir simulateur
                </button>
              </div>

              <div className="border-t border-[#E2E8F0] mt-1 pt-2 flex justify-between font-['Archivo_Narrow'] text-xl font-black text-[#0F172A]">
                <span>{t('details.totalHT', 'Total HT')}</span>
                <span className="text-[#16A34A]">${totalHT.toLocaleString()}</span>
              </div>
            </div>

            {/* Main Booking CTA */}
            {equipment.status === 'disponible' ? (
              <button
                id="btn-confirm-reserve"
                onClick={() => onBook(
                  equipment,
                  `${selectedStartDay} Oct`,
                  `${selectedEndDay} Oct`,
                  calculatedDays,
                  totalHT
                )}
                className="w-full bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-lg font-bold py-3.5 rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#16A34A]/25 hover:shadow-lg"
              >
                <span className="material-symbols-outlined text-[22px]">
                  assignment_turned_in
                </span>
                <span>{t('details.bookNow', 'Réserver maintenant')}</span>
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-[#E2E8F0] text-[#64748B] font-['Archivo_Narrow'] text-lg font-bold py-3.5 rounded-2xl cursor-not-allowed"
              >
                Actuellement Indisponible
              </button>
            )}
          </div>

          {/* Point Focal Mobilo Card */}
          <div className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white p-5 rounded-3xl border border-white/10 shadow-lg flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-md">
                <span className="material-symbols-outlined text-xl">hub</span>
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#86EFAC]">
                  Guichet Unique Exclusif RDC
                </div>
                <h4 className="font-['Archivo_Narrow'] text-base font-bold text-white leading-tight">
                  Gestion & Livraison par Mobilo
                </h4>
              </div>
            </div>

            <p className="text-xs text-white/80 leading-relaxed">
              <strong className="text-[#86EFAC]">Zéro contact direct avec le propriétaire :</strong> Mobilo est votre interlocuteur unique. Nous réservons l'engin, réalisons le contrôle technique contradictoire, assurons le transport par porte-char jusqu'à votre chantier et gérons sa restitution.
            </p>

            <button
              id="btn-open-mobilo-rep-focal"
              onClick={() => onOpenFocalPoint && onOpenFocalPoint(equipment)}
              className="w-full py-2.5 px-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white hover:opacity-95 transition-all text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#16A34A]/25"
            >
              <span className="material-symbols-outlined text-base">support_agent</span>
              <span>{t('details.focalPoint', 'Échanger avec mon Représentant Mobilo')}</span>
            </button>
          </div>

          {/* Mobilo Certified Fleet / Provider Profile Card */}
          <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] border border-[#86EFAC]/40 flex items-center justify-center shrink-0 text-[#16A34A]">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-['Archivo_Narrow'] text-base font-bold text-[#0F172A] truncate">
                    Flotte Partenaire Mobilo RDC
                  </h4>
                  <span
                    className="material-symbols-outlined text-[#16A34A] text-sm shrink-0"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    title="Fournisseur vérifié et sous contrat Mobilo RDC"
                  >
                    verified
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[#64748B] text-xs mt-0.5">
                  <span className="material-symbols-outlined text-[13px] text-[#16A34A]">location_on</span>
                  <span className="truncate">{equipment.location || `${equipment.city}, RDC`}</span>
                </div>
                <div className="text-[11px] text-[#16A34A] font-bold mt-0.5">
                  Interlocuteur garanti : Conseiller Mobilo RDC
                </div>
              </div>
            </div>

            {/* Quick Contact Actions: Chat Mobilo, WhatsApp Mobilo, Hotline Mobilo */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E2E8F0]">
              <button
                id="btn-contact-mobilo-chat"
                onClick={() => onOpenChat(equipment)}
                className="py-2 px-2 rounded-xl bg-[#DCFCE7] text-[#16A34A] hover:bg-[#16A34A] hover:text-white flex items-center justify-center gap-1 text-xs font-bold transition-all cursor-pointer border border-[#86EFAC]/40"
                title="Chat direct avec Mobilo"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                <span>Chat Mobilo</span>
              </button>

              <a
                href={`https://wa.me/243810000000?text=${encodeURIComponent(`Bonjour Mobilo RDC, je souhaite réserver l'équipement ${equipment.title} (${equipment.dailyRate}$/jour) situé à ${equipment.location}. Pouvez-vous organiser la livraison ?`)}`}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-2 rounded-xl bg-[#25D366]/15 text-[#128C7E] hover:bg-[#25D366] hover:text-white flex items-center justify-center gap-1 text-xs font-bold transition-all cursor-pointer border border-[#25D366]/30"
                title="Contacter Mobilo par WhatsApp"
              >
                <span className="material-symbols-outlined text-base">forum</span>
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+243810000000"
                className="py-2 px-2 rounded-xl bg-[#F8FAF8] text-[#0F172A] hover:bg-[#E2E8F0] flex items-center justify-center gap-1 text-xs font-bold transition-all cursor-pointer border border-[#E2E8F0]"
                title="Hotline Mobilo RDC"
              >
                <span className="material-symbols-outlined text-base text-[#16A34A]">call</span>
                <span>Hotline</span>
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
