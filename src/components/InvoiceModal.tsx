import React from 'react';
import { Booking } from '../types';
import { Logo } from './Logo';

interface InvoiceModalProps {
  booking: Booking;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ booking, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  const cdfRate = 2850; // Taux indicatif CDF/USD
  const totalCDF = booking.totalAmount * cdfRate;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-[#E2E8F0] w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] text-[#0F172A]">
        {/* Modal Top Bar */}
        <div className="p-4 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F8FAF8]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#16A34A]">receipt_long</span>
            <span className="font-['Archivo_Narrow'] text-lg font-bold text-[#0F172A]">
              Facture Proforma & Contrat B2B
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] hover:bg-[#F8FAF8] flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <span className="material-symbols-outlined text-sm">print</span>
              <span>Imprimer</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white text-[#64748B] hover:text-[#0F172A] flex items-center justify-center cursor-pointer border border-[#E2E8F0]"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Invoice Printable Sheet */}
        <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 text-xs bg-white">
          {/* Header with Logo */}
          <div className="flex justify-between items-start border-b border-[#E2E8F0] pb-6">
            <div>
              <Logo size="lg" />
              <div className="text-[11px] text-[#64748B] mt-2 font-medium">
                Mobilo RDC SARL • RDC N° RCCM CD/KNG/RCCM/20-B-01234
                <br />
                Avenue des Aviateurs, Gombe, Kinshasa, RDC
                <br />
                TVA / NIF : A0912345Z • contact@mobilo-rdc.cd
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase font-bold text-[#64748B] tracking-wider font-mono">
                FACTURE N°
              </div>
              <div className="font-['Archivo_Narrow'] text-2xl font-black text-[#16A34A]">
                {booking.invoiceNumber}
              </div>
              <div className="text-[11px] text-[#64748B] mt-1">Date: {booking.createdAt}</div>
              <div className="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] font-bold text-[10px] font-mono border border-[#86EFAC]/40">
                STATUT : CONTRAT VALIDÉ
              </div>
            </div>
          </div>

          {/* Client & Booking Info */}
          <div className="grid grid-cols-2 gap-4 bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
            <div>
              <div className="text-[10px] uppercase font-bold text-[#64748B]">CLIENT / PRENEUR :</div>
              <div className="text-sm font-bold text-[#0F172A] mt-0.5">Société Générale des Mines SARL</div>
              <div className="text-[11px] text-[#64748B] mt-0.5">Chantier : {booking.location}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-[#64748B]">DÉTAILS LOCATION :</div>
              <div className="text-xs font-bold text-[#0F172A] mt-0.5">
                Période : {booking.startDate} au {booking.endDate} ({booking.daysCount} jours)
              </div>
              <div className="text-[11px] text-[#64748B]">Mode de règlement : {booking.paymentMethod}</div>
            </div>
          </div>

          {/* Items Table */}
          <div className="border border-[#E2E8F0] rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAF8] border-b border-[#E2E8F0] text-[10px] uppercase text-[#64748B] font-bold">
                  <th className="p-3">Désignation</th>
                  <th className="p-3 text-center">Durée</th>
                  <th className="p-3 text-right">Prix Unitaire HT</th>
                  <th className="p-3 text-right">Total HT (USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                <tr>
                  <td className="p-3 font-bold text-[#0F172A]">
                    {booking.equipmentTitle}
                    <div className="text-[10px] font-normal text-[#64748B]">{booking.power} • {booking.weight}</div>
                  </td>
                  <td className="p-3 text-center font-mono">{booking.daysCount} jours</td>
                  <td className="p-3 text-right font-mono">${booking.dailyRate}</td>
                  <td className="p-3 text-right font-bold font-mono">
                    ${(booking.dailyRate * booking.daysCount).toLocaleString()}
                  </td>
                </tr>
                {booking.withOperator && (
                  <tr>
                    <td className="p-3 text-[#0F172A]">
                      Prestation Opérateur / Conducteur certifié
                    </td>
                    <td className="p-3 text-center font-mono">{booking.daysCount} jours</td>
                    <td className="p-3 text-right font-mono">$50</td>
                    <td className="p-3 text-right font-bold font-mono">
                      ${(50 * booking.daysCount).toLocaleString()}
                    </td>
                  </tr>
                )}
                <tr>
                  <td className="p-3 text-[#0F172A]">
                    Frais de mobilisation & transport porte-char (aller/retour)
                  </td>
                  <td className="p-3 text-center font-mono">Forfait</td>
                  <td className="p-3 text-right font-mono">${booking.logisticFee}</td>
                  <td className="p-3 text-right font-bold font-mono">${booking.logisticFee}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 flex flex-col gap-1 bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
              <div className="flex justify-between text-[#64748B]">
                <span>Sous-total HT :</span>
                <span className="font-bold text-[#0F172A]">${booking.totalAmount.toLocaleString()} USD</span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>TVA (16% RDC) :</span>
                <span className="font-bold text-[#0F172A]">${(booking.totalAmount * 0.16).toFixed(2)} USD</span>
              </div>
              <div className="border-t border-[#E2E8F0] pt-2 flex justify-between font-['Archivo_Narrow'] text-lg font-black text-[#0F172A]">
                <span>Total TTC :</span>
                <span className="text-[#16A34A]">${(booking.totalAmount * 1.16).toFixed(2)} USD</span>
              </div>
              <div className="text-[10px] text-[#64748B] text-right font-mono mt-0.5">
                ≈ {(totalCDF * 1.16).toLocaleString('fr-FR')} CDF
              </div>
            </div>
          </div>

          {/* Footer Notice */}
          <div className="text-[10px] text-[#64748B] leading-relaxed border-t border-[#E2E8F0] pt-4 text-center">
            Paiement certifié via Rawbank ou Mobile Money Mobilo RDC. Pour toute réclamation, contactez le service comptabilité au +243 81 000 0000.
          </div>
        </div>
      </div>
    </div>
  );
};
