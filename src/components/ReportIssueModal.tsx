import React, { useState } from 'react';
import { Booking } from '../types';

interface ReportIssueModalProps {
  booking: Booking;
  onClose: () => void;
}

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ booking, onClose }) => {
  const [issueType, setIssueType] = useState('panne_moteur');
  const [urgency, setUrgency] = useState('haute');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-[#E2E8F0] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col text-[#0F172A]">
        {/* Header */}
        <div className="p-4 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F8FAF8]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#16A34A]">build</span>
            <span className="font-['Archivo_Narrow'] text-lg font-bold text-[#0F172A]">
              Signalement Technique & Dépannage
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#64748B] hover:text-[#0F172A] flex items-center justify-center border border-[#E2E8F0] cursor-pointer"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#16A34A] text-2xl animate-bounce">
              ✓
            </div>
            <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A]">
              Signalement Transmis à l'Équipe Mobile RDC
            </h3>
            <p className="text-xs text-[#64748B] max-w-sm">
              Un mécanicien d'astreinte a été alerté pour votre site ({booking.location}). Nous vous contacterons sous 15 minutes.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 text-xs">
            <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0]">
              <div className="font-bold text-[#0F172A]">{booking.equipmentTitle}</div>
              <div className="text-[11px] text-[#64748B]">Contrat N° {booking.id} • {booking.location}</div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Type de Problème
              </label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none cursor-pointer"
              >
                <option value="panne_moteur">Panne moteur / Démarrage impossible</option>
                <option value="hydraulique">Fuite ou faiblesse hydraulique</option>
                <option value="pneumatique">Crevaison ou chenille endommagée</option>
                <option value="carburant">Ravitaillement carburant d'urgence</option>
                <option value="autre">Autre incident technique</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Niveau d'Urgence sur Chantier
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'normale', label: 'Normale' },
                  { id: 'haute', label: 'Haute (Chantier ralenti)' },
                  { id: 'critique', label: 'Critique (Arrêt total)' },
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setUrgency(lvl.id)}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-bold transition-all text-center ${
                      urgency === lvl.id
                        ? 'border-[#16A34A] bg-[#DCFCE7] text-[#16A34A]'
                        : 'border-[#E2E8F0] bg-[#F8FAF8] text-[#64748B]'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Description du dysfonctionnement
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Précisez le symptôme (voyant allumé, bruit, perte de pression...)"
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl p-3 text-xs text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer"
            >
              Envoyer l'Alerte Dépannage 24/7
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
