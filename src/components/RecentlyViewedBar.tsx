import React from 'react';
import { Equipment } from '../types';
import { RecentlyViewedItem } from '../utils/storage';

interface RecentlyViewedBarProps {
  items: RecentlyViewedItem[];
  onSelectEquipment: (equipment: Equipment) => void;
  onClearHistory: () => void;
}

export const RecentlyViewedBar: React.FC<RecentlyViewedBarProps> = ({
  items,
  onSelectEquipment,
  onClearHistory,
}) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xs mb-6">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
            <span className="material-symbols-outlined text-lg">history</span>
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-['Archivo_Narrow'] text-lg font-black text-[#0F172A] tracking-tight">
                Récemment Consultés
              </h3>
              <span className="bg-[#F8FAF8] text-[#16A34A] border border-[#86EFAC] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
                <span className="material-symbols-outlined text-xs">offline_pin</span>
                Prêt Hors-ligne
              </span>
            </div>
            <p className="text-[11px] text-[#64748B]">
              Consultables sans connexion internet grâce au stockage local
            </p>
          </div>
        </div>

        <button
          onClick={onClearHistory}
          className="text-xs text-[#64748B] hover:text-red-600 font-bold px-2.5 py-1 rounded-xl hover:bg-red-50 transition-colors cursor-pointer flex items-center gap-1"
          title="Effacer l'historique de consultation local"
        >
          <span className="material-symbols-outlined text-sm">delete_sweep</span>
          <span className="hidden sm:inline">Effacer</span>
        </button>
      </div>

      {/* Horizontal Carousel of Recently Viewed items */}
      <div className="flex gap-3.5 overflow-x-auto pb-2 pt-1 hide-scrollbar">
        {items.map(({ equipment, viewedAt }) => (
          <button
            key={equipment.id}
            onClick={() => onSelectEquipment(equipment)}
            className="flex-shrink-0 w-64 bg-[#F8FAF8] hover:bg-white p-3 rounded-2xl border border-[#E2E8F0] hover:border-[#16A34A]/50 transition-all text-left shadow-2xs hover:shadow-sm cursor-pointer group flex flex-col justify-between"
          >
            <div className="flex gap-3">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#E2E8F0] shrink-0 relative">
                <img
                  src={equipment.images[0]}
                  alt={equipment.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#16A34A] truncate">
                  {equipment.categoryLabel}
                </div>
                <h4 className="font-['Archivo_Narrow'] text-sm font-bold text-[#0F172A] truncate group-hover:text-[#16A34A] transition-colors">
                  {equipment.title}
                </h4>
                <div className="flex items-center gap-1 text-[11px] text-[#64748B] mt-0.5">
                  <span className="material-symbols-outlined text-[12px] text-[#16A34A]">location_on</span>
                  <span className="truncate">{equipment.city}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-[#E2E8F0]/70 text-xs">
              <span className="font-['Archivo_Narrow'] font-black text-[#16A34A]">
                ${equipment.dailyRate.toLocaleString()} <span className="text-[10px] text-[#64748B] font-normal">/j</span>
              </span>

              <span className="text-[10px] text-[#64748B] font-mono">
                {formatTimeAgo(viewedAt)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

function formatTimeAgo(timestamp: number): string {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return 'À l\'instant';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `Il y a ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  return 'Récemment';
}
