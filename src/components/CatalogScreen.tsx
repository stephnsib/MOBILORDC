import React, { useState, useMemo } from 'react';
import { Equipment, EquipmentCategory } from '../types';
import { CITIES_DRC } from '../data/equipments';
import { RecentlyViewedBar } from './RecentlyViewedBar';
import { RecentlyViewedItem, getLastSyncTime } from '../utils/storage';
import { useLanguage } from '../context/LanguageContext';

interface CatalogScreenProps {
  equipments: Equipment[];
  onSelectEquipment: (equipment: Equipment) => void;
  initialCategory?: EquipmentCategory;
  initialSearch?: string;
  initialCity?: string;
  onBookNow: (equipment: Equipment) => void;
  recentlyViewed?: RecentlyViewedItem[];
  onClearRecentlyViewed?: () => void;
}

export type SortOption =
  | 'recommended'
  | 'price_asc'
  | 'price_desc'
  | 'newest'
  | 'power_desc'
  | 'rating_desc';

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  equipments,
  onSelectEquipment,
  initialCategory = 'all',
  initialSearch = '',
  initialCity = '',
  onBookNow,
  recentlyViewed = [],
  onClearRecentlyViewed = () => {},
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [filterRecentlyViewedOnly, setFilterRecentlyViewedOnly] = useState(false);

  // Filter and sort
  const filteredEquipments = useMemo(() => {
    return equipments
      .filter((item) => {
        // Filter by recently viewed if toggled
        if (filterRecentlyViewedOnly) {
          const isRecent = recentlyViewed.some((r) => r.equipment.id === item.id);
          if (!isRecent) return false;
        }

        // 1. Category Filter
        if (selectedCategory !== 'all' && item.category !== selectedCategory) {
          return false;
        }

        // 2. Availability Filter
        if (onlyAvailable && item.status !== 'disponible') {
          return false;
        }

        // 3. Direct City Filter (item.city === selectedCity)
        if (
          selectedCity &&
          selectedCity !== 'all' &&
          selectedCity !== 'Toutes les localisations' &&
          item.city !== selectedCity
        ) {
          return false;
        }

        // 4. Max Price Filter (if maxPrice !== null && item.dailyRate > maxPrice)
        if (maxPrice !== null && item.dailyRate > maxPrice) {
          return false;
        }

        // 5. Rich Search Query matching (Title, Model, Type, Category, Engine, Power, City, Description)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchModel = item.model.toLowerCase().includes(q);
          const matchType = item.typeLabel.toLowerCase().includes(q);
          const matchCategory = item.categoryLabel.toLowerCase().includes(q);
          const matchEngine =
            item.specs.engine.toLowerCase().includes(q) ||
            (item.engine?.toLowerCase().includes(q) ?? false);
          const matchPower = item.power.toLowerCase().includes(q);
          const matchCity = item.city.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);

          if (
            !matchTitle &&
            !matchModel &&
            !matchType &&
            !matchCategory &&
            !matchEngine &&
            !matchPower &&
            !matchCity &&
            !matchDesc
          ) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') {
          return a.dailyRate - b.dailyRate;
        }
        if (sortBy === 'price_desc') {
          return b.dailyRate - a.dailyRate;
        }
        if (sortBy === 'newest') {
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || (b.year || 0) - (a.year || 0);
        }
        if (sortBy === 'power_desc') {
          const pA = parseInt(a.power.replace(/\D/g, ''), 10) || 0;
          const pB = parseInt(b.power.replace(/\D/g, ''), 10) || 0;
          return pB - pA;
        }
        if (sortBy === 'rating_desc') {
          return b.rating - a.rating;
        }
        return 0; // 'recommended' default order
      });
  }, [
    equipments,
    selectedCategory,
    onlyAvailable,
    selectedCity,
    maxPrice,
    searchQuery,
    sortBy,
    filterRecentlyViewedOnly,
    recentlyViewed,
  ]);

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-6">
      {/* Header & LocalStorage Offline Cache Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A] font-mono">
            {t('catalog.badge', 'DISPONIBILITÉ NATIONALE EN RDC')}
          </span>
          <h1 className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight">
            {t('catalog.title', 'Catalogue de Machinerie & Véhicules Lourds')}
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
            {t('catalog.subtitle', 'Tarifs B2B transparents, engins révisés et assurés tous risques pour vos chantiers.')}
          </p>
        </div>

        {/* LocalStorage Sync Info Pill */}
        <div className="flex items-center gap-2 self-start md:self-auto bg-white px-3.5 py-2 rounded-2xl border border-[#E2E8F0] shadow-2xs">
          <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse"></span>
          <div className="text-left text-[11px]">
            <div className="font-bold text-[#0F172A] flex items-center gap-1">
              <span>{t('catalog.savedCache', 'Catalogue Sauvegardé')}</span>
              <span className="material-symbols-outlined text-[13px] text-[#16A34A]">save</span>
            </div>
            <div className="text-[10px] text-[#64748B]">{t('catalog.offlineAccess', 'Accès local persistant')} ({getLastSyncTime()})</div>
          </div>
        </div>
      </div>

      {/* RECENTLY VIEWED CAROUSEL (Point LocalStorage Offline) */}
      {recentlyViewed.length > 0 && (
        <RecentlyViewedBar
          items={recentlyViewed}
          onSelectEquipment={onSelectEquipment}
          onClearHistory={onClearRecentlyViewed}
        />
      )}

      {/* Filter and Search Bar Section */}
      <div className="bg-white rounded-3xl p-5 border border-[#E2E8F0] shadow-2xs mb-6 flex flex-col gap-4">
        {/* Top row: Search input */}
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]">
            search
          </span>
          <input
            id="catalog-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('catalog.searchPlaceholder', 'Rechercher par modèle (CAT 336, Howo), moteur, puissance, ville...')}
            className="w-full bg-[#F8FAF8] border border-[#E2E8F0] text-[#0F172A] placeholder-[#64748B] text-xs sm:text-sm font-medium rounded-2xl pl-11 pr-10 py-3.5 outline-none focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>

        {/* Second Row: Dropdowns & Toggles */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1 border-t border-[#E2E8F0]">
          {/* Tri Avancé Dropdown */}
          <div className="relative inline-block shrink-0">
            <select
              id="sort-select-dropdown"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="flex items-center gap-1 px-4 py-2.5 rounded-full border border-[#E2E8F0] bg-white shadow-2xs text-[#0F172A] text-[12px] font-bold uppercase tracking-wider hover:border-[#16A34A] transition-all focus:border-[#16A34A] focus:outline-none appearance-none pr-8 cursor-pointer"
            >
              <option value="recommended">{t('catalog.sort', 'Tri :')} {t('catalog.sort.recommended', 'Recommandés')}</option>
              <option value="price_asc">{t('catalog.sort.priceAsc', 'Prix croissant ($)')}</option>
              <option value="price_desc">{t('catalog.sort.priceDesc', 'Prix décroissant ($)')}</option>
              <option value="newest">{t('catalog.sort.newest', 'Nouveautés récentes')}</option>
              <option value="power_desc">{t('catalog.sort.powerDesc', 'Puissance maximale')}</option>
              <option value="rating_desc">{t('catalog.sort.ratingDesc', 'Meilleures évaluations')}</option>
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[16px] text-[#64748B] pointer-events-none">
              swap_vert
            </span>
          </div>

          {/* Max Price Dropdown Filter */}
          <div className="relative inline-block shrink-0">
            <select
              id="price-filter-select"
              value={maxPrice === null ? '' : String(maxPrice)}
              onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : null)}
              className="flex items-center gap-1 px-4 py-2.5 rounded-full border border-[#E2E8F0] bg-white shadow-2xs text-[#0F172A] text-[12px] font-bold uppercase tracking-wider hover:border-[#16A34A] transition-all focus:border-[#16A34A] focus:outline-none appearance-none pr-8 cursor-pointer"
            >
              <option value="">{t('catalog.budgetAll', 'Budget max : Tous')}</option>
              <option value="500">{t('catalog.budget500', 'Moins de $500 / jour')}</option>
              <option value="1000">{t('catalog.budget1000', 'Moins de $1,000 / jour')}</option>
              <option value="1500">{t('catalog.budget1500', 'Moins de $1,500 / jour')}</option>
              <option value="2000">{t('catalog.budget2000', 'Moins de $2,000 / jour')}</option>
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[16px] text-[#64748B] pointer-events-none">
              arrow_drop_down
            </span>
          </div>

          {/* Location Dropdown Filter */}
          <div className="relative inline-block shrink-0">
            <select
              id="location-filter-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="flex items-center gap-1 px-4 py-2.5 rounded-full border border-[#E2E8F0] bg-white shadow-2xs text-[#0F172A] text-[12px] font-bold uppercase tracking-wider hover:border-[#16A34A] transition-all focus:border-[#16A34A] focus:outline-none appearance-none pr-8 cursor-pointer"
            >
              <option value="">{t('catalog.locationAll', 'Localisation : Toutes')}</option>
              {CITIES_DRC.filter((c) => c !== 'Toutes les localisations').map((city) => (
                <option key={city} value={city}>
                  {t('catalog.location', 'Localisation :')} {city}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-[16px] text-[#64748B] pointer-events-none">
              arrow_drop_down
            </span>
          </div>

          {/* Available Only Toggle */}
          <button
            id="btn-filter-available"
            onClick={() => setOnlyAvailable(!onlyAvailable)}
            className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-[12px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-2xs ${
              onlyAvailable
                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A]'
                : 'border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${onlyAvailable ? 'bg-[#16A34A]' : 'bg-[#64748B]'}`}></span>
            {t('catalog.availableOnly', 'Disponibles uniquement')}
          </button>

          {/* Filter recently viewed toggle */}
          {recentlyViewed.length > 0 && (
            <button
              onClick={() => setFilterRecentlyViewedOnly(!filterRecentlyViewedOnly)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-[12px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-2xs ${
                filterRecentlyViewedOnly
                  ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A]'
                  : 'border-[#E2E8F0] bg-white text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">history</span>
              {t('catalog.recentlyViewed', 'Récemment vus')} ({recentlyViewed.length})
            </button>
          )}
        </div>

        {/* Quick Sorting Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pt-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] shrink-0 mr-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-[15px] text-[#16A34A]">sort</span>
            {t('catalog.quickSort', 'Tri rapide :')}
          </span>

          {/* Prix croissant */}
          <button
            id="sort-btn-price-asc"
            onClick={() => setSortBy('price_asc')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 border ${
              sortBy === 'price_asc'
                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A] shadow-xs'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
            {t('catalog.sort.priceAsc', 'Prix croissant')}
          </button>

          {/* Prix décroissant */}
          <button
            id="sort-btn-price-desc"
            onClick={() => setSortBy('price_desc')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 border ${
              sortBy === 'price_desc'
                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A] shadow-xs'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">arrow_downward</span>
            {t('catalog.sort.priceDesc', 'Prix décroissant')}
          </button>

          {/* Nouveautés */}
          <button
            id="sort-btn-newest"
            onClick={() => setSortBy('newest')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 border ${
              sortBy === 'newest'
                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A] shadow-xs'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">new_releases</span>
            {t('catalog.sort.newest', 'Nouveautés')}
          </button>

          {/* Puissance max */}
          <button
            id="sort-btn-power"
            onClick={() => setSortBy('power_desc')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 border ${
              sortBy === 'power_desc'
                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A] shadow-xs'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            {t('catalog.sort.powerDesc', 'Puissance max')}
          </button>

          {/* Recommandés reset button */}
          {(sortBy !== 'recommended' || maxPrice !== null || selectedCity !== '' || searchQuery !== '' || filterRecentlyViewedOnly) && (
            <button
              onClick={() => {
                setSortBy('recommended');
                setMaxPrice(null);
                setSelectedCity('');
                setSearchQuery('');
                setSelectedCategory('all');
                setOnlyAvailable(false);
                setFilterRecentlyViewedOnly(false);
              }}
              className="text-[11px] text-[#64748B] hover:text-[#16A34A] underline font-medium cursor-pointer shrink-0 ml-1"
            >
              {t('catalog.resetFilters', 'Réinitialiser les filtres')}
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-6 pb-2">
        {[
          { id: 'all', label: t('cat.all', 'Tous les engins'), count: equipments.length },
          { id: 'engins_btp', label: t('cat.engins_btp', 'Engins BTP & Mines'), count: equipments.filter(e => e.category === 'engins_btp').length },
          { id: 'camions', label: t('cat.camions', 'Camions & Bennes'), count: equipments.filter(e => e.category === 'camions').length },
          { id: 'tracteurs', label: t('cat.tracteurs', 'Tracteurs Agricoles'), count: equipments.filter(e => e.category === 'tracteurs').length },
          { id: 'bus', label: t('cat.bus', 'Bus & Transport'), count: equipments.filter(e => e.category === 'bus').length },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id as EquipmentCategory)}
            className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-[#16A34A] text-white shadow-md shadow-[#16A34A]/25'
                : 'bg-white border border-[#E2E8F0] text-[#0F172A] hover:border-[#16A34A]/50 hover:bg-[#F8FAF8]'
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-[#F8FAF8] text-[#64748B]'
              }`}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      {filteredEquipments.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#E2E8F0] shadow-sm my-8">
          <span className="material-symbols-outlined text-5xl text-[#64748B] mb-3">search_off</span>
          <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A] mb-1">
            {t('catalog.noResultsTitle', 'Aucun équipement trouvé')}
          </h3>
          <p className="text-sm text-[#64748B] mb-4">
            {t('catalog.noResultsDesc', 'Essayez d’élargir vos filtres de recherche ou sélectionnez une autre ville.')}
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setSelectedCity('');
              setMaxPrice(null);
              setOnlyAvailable(false);
              setSortBy('recommended');
              setFilterRecentlyViewedOnly(false);
            }}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            {t('catalog.resetFilters', 'Réinitialiser tous les filtres')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEquipments.map((eq) => (
            <article
              key={eq.id}
              onClick={() => onSelectEquipment(eq)}
              className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden flex flex-col hover:shadow-xl transition-all cursor-pointer group shadow-2xs"
            >
              {/* Image with status & novelty badge */}
              <div className="relative h-52 w-full bg-[#F8FAF8] overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                  src={eq.images[0]}
                  alt={eq.title}
                  loading="lazy"
                />

                {/* categoryLabel Badge */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                  {eq.categoryLabel}
                </div>

                {/* Status or New Badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {eq.isNew && (
                    <span className="bg-[#16A34A] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                      {t('catalog.sort.newest', 'NOUVEAU')}
                    </span>
                  )}
                  {eq.status === 'disponible' ? (
                    <span className="bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#86EFAC] shadow-xs">
                      {t('card.available', 'DISPONIBLE')}
                    </span>
                  ) : (
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-200 shadow-xs">
                      {t('card.reserved', 'EN COURS')}
                    </span>
                  )}
                </div>

                {/* City & Rating floating footer on image */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center bg-black/50 backdrop-blur-md text-white px-3 py-1.5 rounded-2xl text-xs">
                  <span className="flex items-center gap-1 font-medium truncate">
                    <span className="material-symbols-outlined text-[14px] text-[#86EFAC]">location_on</span>
                    <span className="truncate">{eq.city}</span>
                  </span>
                  <span className="flex items-center gap-1 text-amber-300 font-bold shrink-0">
                    <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span>{eq.rating}</span>
                    <span className="text-[10px] text-white/80">({eq.reviewCount || 12})</span>
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] tracking-tight group-hover:text-[#16A34A] transition-colors line-clamp-1">
                    {eq.title}
                  </h3>
                  <p className="text-xs text-[#64748B] font-medium mt-0.5 line-clamp-1">
                    {eq.typeLabel} {eq.year ? `• Année ${eq.year}` : ''}
                  </p>

                  {/* Technical Specs Tags */}
                  <div className="grid grid-cols-2 gap-2 my-3.5 pt-3 border-t border-[#E2E8F0]">
                    {/* Spec 1: Engine */}
                    <div className="flex items-center gap-2 bg-[#F8FAF8] p-2 rounded-xl border border-[#E2E8F0]">
                      <span className="material-symbols-outlined text-[16px] text-[#16A34A] shrink-0">
                        settings
                      </span>
                      <div className="overflow-hidden">
                        <span className="text-[9px] uppercase tracking-wider text-[#64748B] font-bold block">
                          {t('card.fuel', 'MOTEUR')}
                        </span>
                        <span className="text-[11px] font-bold text-[#0F172A] truncate block">
                          {eq.specs.engine}
                        </span>
                      </div>
                    </div>

                    {/* Spec 2: Power */}
                    <div className="flex items-center gap-2 bg-[#F8FAF8] p-2 rounded-xl border border-[#E2E8F0]">
                      <span className="material-symbols-outlined text-[16px] text-[#16A34A] shrink-0">
                        bolt
                      </span>
                      <div className="overflow-hidden">
                        <span className="text-[9px] uppercase tracking-wider text-[#64748B] font-bold block">
                          {t('card.power', 'PUISSANCE')}
                        </span>
                        <span className="text-[11px] font-bold text-[#0F172A] truncate block">
                          {eq.power}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price and Action button */}
                <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-[#64748B] tracking-wider">
                      {t('card.dailyRate', 'TARIF B2B')}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-['Archivo_Narrow'] text-2xl font-black text-[#16A34A]">
                        ${eq.dailyRate.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#64748B] font-medium">{t('search.priceDay', '/ jour')}</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookNow(eq);
                    }}
                    className="px-4 py-2 rounded-2xl bg-[#DCFCE7] hover:bg-[#16A34A] text-[#16A34A] hover:text-white font-bold text-xs transition-all cursor-pointer flex items-center gap-1 shadow-2xs group-hover:bg-[#16A34A] group-hover:text-white"
                  >
                    <span>{t('card.bookNow', 'Réserver')}</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
