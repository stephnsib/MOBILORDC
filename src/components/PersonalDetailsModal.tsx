import React, { useState } from 'react';
import { UserProfile } from '../types';

interface PersonalDetailsModalProps {
  user: UserProfile | null;
  onClose: () => void;
  onSave: (updated: Partial<UserProfile>) => void;
  onLogout?: () => void;
}

export const PersonalDetailsModal: React.FC<PersonalDetailsModalProps> = ({
  user,
  onClose,
  onSave,
  onLogout,
}) => {
  const [name, setName] = useState(user?.name || '');
  const [company, setCompany] = useState(user?.company || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || 'direction@katangamining.cd');
  const [rccm, setRccm] = useState('CD/LSH/RCCM/19-B-0489');
  const [nif, setNif] = useState('A1209874X');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, company, phone });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-[#E2E8F0] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col text-[#0F172A]">
        {/* Header */}
        <div className="p-4 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F8FAF8]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#16A34A]">badge</span>
            <span className="font-['Archivo_Narrow'] text-lg font-bold text-[#0F172A]">
              Informations Entreprise & Preneur
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#64748B] hover:text-[#0F172A] flex items-center justify-center border border-[#E2E8F0] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 text-xs">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              Nom du Responsable
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              Raison Sociale de l'Entreprise
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Téléphone RDC
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                Email Professionnel
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                N° RCCM (RDC)
              </label>
              <input
                type="text"
                value={rccm}
                onChange={(e) => setRccm(e.target.value)}
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                NIF / Identifiant Fiscal
              </label>
              <input
                type="text"
                value={nif}
                onChange={(e) => setNif(e.target.value)}
                className="bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#16A34A]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2">
            {user && (
              <button
                type="button"
                id="btn-personal-details-logout"
                onClick={() => {
                  onClose();
                  if (onLogout) {
                    onLogout();
                  } else {
                    window.dispatchEvent(new CustomEvent('open-logout'));
                  }
                }}
                className="py-3 px-4 rounded-2xl bg-red-50 hover:bg-red-100 text-red-600 font-bold border border-red-200 text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span>Déconnexion</span>
              </button>
            )}

            <button
              type="submit"
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
