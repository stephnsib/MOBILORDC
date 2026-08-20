import React, { useState } from 'react';
import { Equipment, EquipmentCategory } from '../types';
import { CITIES_DRC } from '../data/equipments';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipments: Equipment[];
  onSelectEquipment: (equipment: Equipment) => void;
  onNavigateToCatalog: (category?: EquipmentCategory, city?: string, query?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  equipments,
  onSelectEquipment,
  onNavigateToCatalog,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory>('all');

  if (!isOpen) return null;

  const filteredResults = equipments.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (
      selectedCity &&
      selectedCity !== 'all' &&
      selectedCity !== 'Toutes les localisations' &&
      item.city !== selectedCity
    ) {
      return false;
    }
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      const match =
        item.title.toLowerCase().includes(q) ||
        item.model.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.specs.engine.toLowerCase().includes(q) ||
        item.power.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleFullSearch = () => {
    onNavigateToCatalog(selectedCategory, selectedCity, query);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] z-10 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="p-4 border-b border-[#E2E8F0] flex items-center gap-3">
          <span className="material-symbols-outlined text-[#16A34A] text-2xl">search</span>
          <input
            id="modal-search-input"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleFullSearch()}
            placeholder="Rechercher un engin (ex: CAT 336, Tracteur 150 CV, Camion benne...)"
            className="flex-1 text-sm font-medium text-[#0F172A] placeholder-[#64748B]/70 outline-none bg-transparent"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#64748B] hover:text-[#0F172A] text-xs cursor-pointer p-1"
            >
              ✕
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F8FAF8] border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] cursor-pointer text-sm"
          >
            ✕
          </button>
        </div>

        {/* Quick Filter Row */}
        <div className="p-3 bg-[#F8FAF8] border-b border-[#E2E8F0] flex gap-2 overflow-x-auto hide-scrollbar">
          {/* City selector */}
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] outline-none cursor-pointer"
          >
            {CITIES_DRC.map((city) => (
              <option key={city} value={city === 'Toutes les localisations' ? '' : city}>
                {city === 'Toutes les localisations' ? 'Toutes les villes' : city}
              </option>
            ))}
          </select>

          {/* Category Pills */}
          {[
            { id: 'all', label: 'Tous' },
            { id: 'camions', label: 'Camions' },
            { id: 'tracteurs', label: 'Tracteurs' },
            { id: 'bus', label: 'Bus' },
            { id: 'engins_btp', label: 'Engins BTP' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as EquipmentCategory)}
              className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl border whitespace-nowrap cursor-pointer transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#16A34A] text-white border-[#16A34A]'
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 divide-y divide-[#E2E8F0]">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center text-[#64748B]">
              <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
              <p className="text-sm font-medium">Aucun résultat trouvé pour cette recherche.</p>
            </div>
          ) : (
            filteredResults.map((eq) => (
              <div
                key={eq.id}
                onClick={() => {
                  onSelectEquipment(eq);
                  onClose();
                }}
                className="pt-2 first:pt-0 flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#F8FAF8] cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#F8FAF8] border border-[#E2E8F0] overflow-hidden shrink-0">
                    <img src={eq.images[0]} alt={eq.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-['Archivo_Narrow'] text-base font-bold text-[#0F172A]">
                      {eq.title}
                    </div>
                    <div className="text-xs text-[#64748B] flex items-center gap-1.5">
                      <span className="font-medium">{eq.location}</span>
                      <span>•</span>
                      <span>{eq.power}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-['Archivo_Narrow'] text-lg font-black text-[#16A34A]">
                    ${eq.dailyRate}
                  </div>
                  <div className="text-[10px] text-[#64748B]">/ jour</div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer with full catalog CTA */}
        <div className="p-3 border-t border-[#E2E8F0] bg-[#F8FAF8] flex justify-between items-center">
          <span className="text-xs text-[#64748B] font-medium">
            {filteredResults.length} résultat{filteredResults.length > 1 ? 's' : ''}
          </span>
          <button
            onClick={handleFullSearch}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-xs hover:shadow-sm cursor-pointer"
          >
            Voir dans le catalogue complet →
          </button>
        </div>
      </div>
    </div>
  );
};
