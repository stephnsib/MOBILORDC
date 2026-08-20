import React from 'react';

interface ChatFloatingButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

export const ChatFloatingButton: React.FC<ChatFloatingButtonProps> = ({ onClick, isOpen }) => {
  if (isOpen) return null;

  return (
    <button
      id="floating-chatbot-btn"
      onClick={onClick}
      aria-label="Ouvrir le Chatbot IA Mobilo"
      className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#0F172A] hover:bg-[#16A34A] text-white rounded-full shadow-2xl border border-white/20 hover:border-[#86EFAC] transition-all duration-300 group cursor-pointer hover:scale-105 active:scale-95"
    >
      {/* Animated glow circle */}
      <div className="relative flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22C55E] to-[#15803D] flex items-center justify-center text-white font-bold shadow-md shadow-[#22C55E]/30">
          <span className="material-symbols-outlined text-[18px]">smart_toy</span>
        </div>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22C55E] border border-[#0F172A]"></span>
        </span>
      </div>

      <div className="text-left hidden sm:flex flex-col pr-1">
        <div className="text-xs font-bold text-white flex items-center gap-1.5 leading-none">
          <span>MobiloBot IA</span>
          <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#22C55E] text-[#0F172A] font-extrabold uppercase font-mono">
            RDC
          </span>
        </div>
        <span className="text-[10px] text-[#94A3B8] group-hover:text-white/90 leading-tight mt-0.5">
          Besoin d'un conseil engin ?
        </span>
      </div>
    </button>
  );
};
