import React, { useState } from 'react';

interface PaymentMethodsModalProps {
  onClose: () => void;
}

export const PaymentMethodsModal: React.FC<PaymentMethodsModalProps> = ({ onClose }) => {
  const [methods] = useState([
    { id: '1', name: 'M-Pesa Vodacom', detail: '+243 81 234 5678', default: true, icon: 'phone_android' },
    { id: '2', name: 'Orange Money RDC', detail: '+243 89 765 4321', default: false, icon: 'phone_android' },
    { id: '3', name: 'Airtel Money RDC', detail: '+243 99 112 3344', default: false, icon: 'phone_android' },
    { id: '4', name: 'Rawbank Compte Entreprise USD', detail: 'RIB: 00018-01234567890-88', default: false, icon: 'account_balance' },
  ]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-[#E2E8F0] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col text-[#0F172A]">
        {/* Header */}
        <div className="p-4 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F8FAF8]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#16A34A]">account_balance_wallet</span>
            <span className="font-['Archivo_Narrow'] text-lg font-bold text-[#0F172A]">
              Moyens de Paiement RDC
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#64748B] hover:text-[#0F172A] flex items-center justify-center border border-[#E2E8F0] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4 text-xs">
          <p className="text-[#64748B]">
            Configurez vos comptes Mobile Money et comptes bancaires pour les règlements instantanés et factures en RDC.
          </p>

          <div className="flex flex-col gap-2.5">
            {methods.map((m) => (
              <div
                key={m.id}
                className="p-3.5 bg-[#F8FAF8] rounded-2xl border border-[#E2E8F0] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A]">
                    <span className="material-symbols-outlined">{m.icon}</span>
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A] flex items-center gap-2">
                      <span>{m.name}</span>
                      {m.default && (
                        <span className="text-[9px] bg-[#DCFCE7] text-[#16A34A] px-2 py-0.5 rounded-full font-bold uppercase">
                          Par défaut
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#64748B] font-mono mt-0.5">{m.detail}</div>
                  </div>
                </div>

                <span className="material-symbols-outlined text-[#16A34A] text-lg">check_circle</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer text-center"
          >
            Ajouter un nouveau compte
          </button>
        </div>
      </div>
    </div>
  );
};
