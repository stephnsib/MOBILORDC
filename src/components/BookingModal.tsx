import React, { useState } from 'react';
import { Equipment, Booking } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface BookingModalProps {
  equipment: Equipment;
  initialStartDate?: string;
  initialEndDate?: string;
  initialDays?: number;
  initialTotal?: number;
  onClose: () => void;
  onConfirmBooking: (newBooking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  equipment,
  initialStartDate = "12 Oct 2026",
  initialEndDate = "15 Oct 2026",
  initialDays = 4,
  onClose,
  onConfirmBooking,
}) => {
  const { t } = useLanguage();
  const [startDate, setStartDate] = useState(initialStartDate);
  const [endDate, setEndDate] = useState(initialEndDate);
  const [days, setDays] = useState(initialDays);
  const [siteLocation, setSiteLocation] = useState("Site Minier Ruashi, Lubumbashi");
  const [withOperator, setWithOperator] = useState(true);
  const [withFuelPlein, setWithFuelPlein] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'airtel' | 'orange' | 'card' | 'bank'>('mpesa');
  const [phoneForMobileMoney, setPhoneForMobileMoney] = useState("+243 81 234 5678");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const dailyRate = equipment.dailyRate;
  const operatorFee = withOperator ? 50 * days : 0;
  const logisticFee = 250;
  const totalAmount = dailyRate * days + operatorFee + logisticFee;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking: Booking = {
        id: `BK-${Date.now().toString().slice(-6)}`,
        equipmentId: equipment.id,
        equipmentTitle: equipment.title,
        equipmentCategory: equipment.categoryLabel,
        equipmentImage: equipment.images[0],
        weight: equipment.specs.weight,
        power: equipment.power,
        startDate: startDate,
        endDate: endDate,
        daysCount: days,
        dailyRate: equipment.dailyRate,
        logisticFee: logisticFee,
        totalAmount: totalAmount,
        status: 'en_cours',
        returnDaysLeft: days,
        progressPercent: 10,
        invoiceNumber: `INV-MOB-${Date.now().toString().slice(-4)}`,
        location: siteLocation,
        withOperator: withOperator,
        paymentMethod: paymentMethod.toUpperCase(),
        createdAt: new Date().toLocaleDateString('fr-FR'),
      };

      setIsSubmitting(false);
      setSuccess(true);

      setTimeout(() => {
        onConfirmBooking(newBooking);
      }, 1200);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-[#E2E8F0] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-[#0F172A]">
        {/* Header */}
        <div className="p-5 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F8FAF8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#15803D] flex items-center justify-center text-white font-bold shadow-xs">
              <span className="material-symbols-outlined text-xl">fact_check</span>
            </div>
            <div>
              <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A]">
                {t('booking.modalTitle', 'Finaliser la Réservation')}
              </h3>
              <p className="text-xs text-[#64748B] font-medium">{equipment.title} - RDC</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0] flex items-center justify-center cursor-pointer transition-colors border border-[#E2E8F0]"
          >
            ✕
          </button>
        </div>

        {success ? (
          <div className="p-8 text-center flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A] text-3xl animate-bounce">
              <span className="material-symbols-outlined text-3xl text-[#16A34A]">check</span>
            </div>
            <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A]">
              {t('booking.successTitle', 'Réservation Confirmée !')}
            </h3>
            <p className="text-xs text-[#64748B] max-w-xs">
              {t('booking.successDesc', 'Votre réservation a été validée. L’engin sera préparé et convoyé à l’adresse spécifiée. Vous pouvez suivre l’état dans "Mes Réservations".')}
            </p>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="p-5 sm:p-6 overflow-y-auto flex flex-col gap-4 text-xs">
            {/* Equipment Summary Banner */}
            <div className="bg-[#F8FAF8] p-3.5 rounded-2xl border border-[#E2E8F0] flex items-center gap-3">
              <img
                src={equipment.images[0]}
                alt={equipment.title}
                className="w-16 h-14 object-cover rounded-xl border border-[#E2E8F0]"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-['Archivo_Narrow'] text-base font-bold text-[#0F172A] truncate">{equipment.title}</h4>
                <div className="text-[11px] text-[#64748B] font-medium">${equipment.dailyRate}/jour • {equipment.location}</div>
              </div>
            </div>

            {/* Dates & Duration */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {t('details.startDate', 'Date de Début')}
                </label>
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  {t('details.endDate', 'Date de Fin')}
                </label>
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                />
              </div>
            </div>

            {/* Site Location in DRC */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                {t('details.siteLocation', 'Lieu de livraison / Chantier en RDC')}
              </label>
              <input
                type="text"
                required
                value={siteLocation}
                onChange={(e) => setSiteLocation(e.target.value)}
                placeholder="Ex: Chantier RN1, Kolwezi ou Gombe Kinshasa"
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>

            {/* Options Checkboxes */}
            <div className="flex flex-col gap-2 pt-1">
              <label className="flex items-center gap-2.5 bg-[#F8FAF8] p-2.5 rounded-xl border border-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={withOperator}
                  onChange={(e) => setWithOperator(e.target.checked)}
                  className="rounded text-[#16A34A] focus:ring-[#16A34A] accent-[#16A34A]"
                />
                <span className="text-xs font-bold text-[#0F172A]">
                  {t('details.withOperator', 'Chauffeur / Opérateur certifié inclus')} (+$50/j)
                </span>
              </label>

              <label className="flex items-center gap-2.5 bg-[#F8FAF8] p-2.5 rounded-xl border border-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={withFuelPlein}
                  onChange={(e) => setWithFuelPlein(e.target.checked)}
                  className="rounded text-[#16A34A] focus:ring-[#16A34A] accent-[#16A34A]"
                />
                <span className="text-xs font-bold text-[#0F172A]">
                  Plein de gazole à la livraison (Inclus contrat B2B)
                </span>
              </label>
            </div>

            {/* Payment Method Selector */}
            <div className="flex flex-col gap-1.5 pt-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                {t('details.paymentMethod', 'Mode de Paiement')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'mpesa', name: 'M-Pesa Vodacom' },
                  { id: 'airtel', name: 'Airtel Money' },
                  { id: 'orange', name: 'Orange Money' },
                  { id: 'bank', name: 'Rawbank / Virement' },
                  { id: 'card', name: 'Carte Bancaire' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all text-center truncate ${
                      paymentMethod === pm.id
                        ? 'border-[#16A34A] bg-[#DCFCE7] text-[#16A34A]'
                        : 'border-[#E2E8F0] bg-[#F8FAF8] text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {pm.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Money Phone input if applicable */}
            {(paymentMethod === 'mpesa' || paymentMethod === 'airtel' || paymentMethod === 'orange') && (
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Numéro Mobile Money pour validation
                </label>
                <input
                  type="text"
                  value={phoneForMobileMoney}
                  onChange={(e) => setPhoneForMobileMoney(e.target.value)}
                  className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
                />
              </div>
            )}

            {/* Financial Summary */}
            <div className="bg-[#F8FAF8] p-3.5 rounded-2xl border border-[#E2E8F0] flex flex-col gap-1.5 mt-1">
              <div className="flex justify-between text-[#64748B]">
                <span>{t('details.rentalDuration', 'Location')} ({days} {t('details.days', 'jours')}) :</span>
                <span className="font-bold text-[#0F172A]">${(dailyRate * days).toLocaleString()}</span>
              </div>
              {withOperator && (
                <div className="flex justify-between text-[#64748B]">
                  <span>{t('details.withOperator', 'Opérateur qualifié')} :</span>
                  <span className="font-bold text-[#0F172A]">${operatorFee.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#64748B]">
                <span>{t('details.logisticFee', 'Logistique porte-char')} :</span>
                <span className="font-bold text-[#0F172A]">${logisticFee.toLocaleString()}</span>
              </div>
              <div className="border-t border-[#E2E8F0] pt-2 flex justify-between font-['Archivo_Narrow'] text-lg font-black text-[#0F172A]">
                <span>{t('details.totalHT', 'Total Contrat HT')} :</span>
                <span className="text-[#16A34A]">${totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Validation en cours...</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-lg">check_circle</span>
                  <span>{t('booking.confirmOrder', 'Confirmer la commande')} (${totalAmount.toLocaleString()})</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
