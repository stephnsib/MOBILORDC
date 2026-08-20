import React, { useState } from 'react';
import { Equipment, EquipmentCategory } from '../types';
import { CITIES_DRC } from '../data/equipments';
import { Logo } from './Logo';
import { RecentlyViewedBar } from './RecentlyViewedBar';
import { RecentlyViewedItem } from '../utils/storage';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';

interface HomeScreenProps {
  equipments: Equipment[];
  onSelectEquipment: (equipment: Equipment) => void;
  onNavigateToCatalog: (category?: EquipmentCategory, city?: string, query?: string) => void;
  onBookNow: (equipment: Equipment) => void;
  onOpenChat: (equipment?: Equipment) => void;
  onOpenFocalPoint?: (equipment?: Equipment) => void;
  onOpenAddEquipment?: () => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  recentlyViewed?: RecentlyViewedItem[];
  onClearRecentlyViewed?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  equipments,
  onSelectEquipment,
  onNavigateToCatalog,
  onBookNow,
  onOpenChat,
  onOpenFocalPoint,
  onOpenAddEquipment,
  onOpenAuth,
  recentlyViewed = [],
  onClearRecentlyViewed = () => {},
}) => {
  const { t } = useLanguage();
  const [searchCategory, setSearchCategory] = useState<EquipmentCategory>('all');
  const [searchCity, setSearchCity] = useState<string>('');
  const [searchKeywords, setSearchKeywords] = useState<string>('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigateToCatalog(searchCategory, searchCity, searchKeywords);
  };

  // 4 Main Equipment Categories
  const mainCategories = [
    {
      id: 'camions' as EquipmentCategory,
      title: t('cat.camions', 'Camions & Bennes'),
      subtitle: t('cat.camions.sub', 'Bennes 6x4, 8x4, plateaux, citernes'),
      icon: 'local_shipping',
      count: t('cat.camions.count', '42 disponibles'),
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'tracteurs' as EquipmentCategory,
      title: t('cat.tracteurs', 'Tracteurs Agricoles'),
      subtitle: t('cat.tracteurs.sub', '110 à 240 CV, labour, hersage, récolte'),
      icon: 'agriculture',
      count: t('cat.tracteurs.count', '18 disponibles'),
      image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'bus' as EquipmentCategory,
      title: t('cat.bus', 'Bus & Transport'),
      subtitle: t('cat.bus.sub', '30 à 60 places, navettes chantiers & mines'),
      icon: 'directions_bus',
      count: t('cat.bus.count', '24 disponibles'),
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'engins_btp' as EquipmentCategory,
      title: t('cat.engins_btp', 'Engins BTP & Mines'),
      subtitle: t('cat.engins_btp.sub', 'Pelleteuses, bulldozers, grues 50T'),
      icon: 'construction',
      count: t('cat.engins_btp.count', '65 disponibles'),
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80',
    },
  ];

  // Popular equipment
  const popularEquipments = equipments.slice(0, 4);

  return (
    <div className="w-full flex flex-col gap-12 sm:gap-16 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#EBF7EE] via-[#F3FAF5] to-[#F8FAF8] pt-6 pb-12 sm:pb-20 px-4 md:px-8 border-b border-[#E2E8F0]">
        {/* Subtle Decorative Elements matching Logo Green */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-[#22C55E]/15 to-[#16A34A]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-gradient-to-tr from-[#16A34A]/10 to-[#86EFAC]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1280px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-xs mb-4">
                <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
                <span className="text-xs font-bold text-[#16A34A] uppercase tracking-wider font-mono">
                  {t('hero.badge', 'Plateforme N°1 en RDC • Kinshasa & Katanga')}
                </span>
              </div>

              <h1 className="font-['Archivo_Narrow'] text-4xl sm:text-5xl lg:text-6xl font-black text-[#0F172A] tracking-tight leading-[1.08] mb-4">
                {t('hero.title1', 'Location d’équipements & engins industriels')}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] via-[#16A34A] to-[#15803D]">
                  {t('hero.titleHighlight', 'en RDC')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] font-medium leading-relaxed mb-8 max-w-2xl">
                {t('hero.subtitle', 'Trouvez et louez rapidement des camions bennes, bulldozers, tracteurs agricoles et bus de transport certifiés pour vos chantiers miniers, agricoles et BTP en République démocratique du Congo.')}
              </p>

              {/* Comprehensive Search Bar (Type + Ville + Mots clés) */}
              <form
                onSubmit={handleHeroSearch}
                className="w-full bg-white p-3 sm:p-4 rounded-3xl border border-[#E2E8F0] shadow-lg shadow-[#16A34A]/5 flex flex-col md:flex-row gap-3 items-stretch md:items-center"
              >
                {/* Type d'équipement */}
                <div className="flex-1 flex items-center gap-2.5 px-3 py-2 bg-[#F8FAF8] rounded-2xl border border-[#E2E8F0]">
                  <span className="material-symbols-outlined text-[#16A34A] text-xl">
                    construction
                  </span>
                  <div className="flex-1 flex flex-col text-left">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      {t('hero.typeLabel', "Type d'équipement")}
                    </label>
                    <select
                      id="hero-select-category"
                      value={searchCategory}
                      onChange={(e) => setSearchCategory(e.target.value as EquipmentCategory)}
                      className="bg-transparent text-xs font-bold text-[#0F172A] outline-none cursor-pointer w-full"
                    >
                      <option value="all">{t('cat.all', 'Tous les engins')}</option>
                      <option value="camions">{t('cat.camions', 'Camions & Bennes')}</option>
                      <option value="tracteurs">{t('cat.tracteurs', 'Tracteurs agricoles')}</option>
                      <option value="bus">{t('cat.bus', 'Bus & Transport')}</option>
                      <option value="engins_btp">{t('cat.engins_btp', 'Engins BTP (Pelles, Grues)')}</option>
                    </select>
                  </div>
                </div>

                {/* Ville en RDC */}
                <div className="flex-1 flex items-center gap-2.5 px-3 py-2 bg-[#F8FAF8] rounded-2xl border border-[#E2E8F0]">
                  <span className="material-symbols-outlined text-[#16A34A] text-xl">
                    location_on
                  </span>
                  <div className="flex-1 flex flex-col text-left">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      {t('hero.cityLabel', 'Ville en RDC')}
                    </label>
                    <select
                      id="hero-select-city"
                      value={searchCity}
                      onChange={(e) => setSearchCity(e.target.value)}
                      className="bg-transparent text-xs font-bold text-[#0F172A] outline-none cursor-pointer w-full"
                    >
                      {CITIES_DRC.map((c) => (
                        <option key={c} value={c === 'Toutes les localisations' ? '' : c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Search Button */}
                <button
                  type="submit"
                  id="hero-btn-search"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-xl">search</span>
                  <span>{t('hero.searchBtn', 'Rechercher')}</span>
                </button>
              </form>

              {/* Quick stats counter */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-6 pt-6 border-t border-[#E2E8F0] w-full">
                <div>
                  <div className="font-['Archivo_Narrow'] text-2xl sm:text-3xl font-black text-[#0F172A]">
                    150+
                  </div>
                  <div className="text-xs text-[#64748B] font-medium">{t('hero.statEquipments', 'Engins disponibles')}</div>
                </div>
                <div>
                  <div className="font-['Archivo_Narrow'] text-2xl sm:text-3xl font-black text-[#0F172A]">
                    6 Villes
                  </div>
                  <div className="text-xs text-[#64748B] font-medium">{t('hero.statCities', 'Kinshasa & Katanga')}</div>
                </div>
                <div>
                  <div className="font-['Archivo_Narrow'] text-2xl sm:text-3xl font-black text-[#16A34A]">
                    24/7
                  </div>
                  <div className="text-xs text-[#64748B] font-medium">{t('hero.statSupport', 'Assistance chantier')}</div>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80"
                  alt="Chantier BTP en RDC"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A34A] text-white text-[11px] font-bold uppercase tracking-wider mb-2 w-fit">
                    {t('hero.immediateDispatch', 'Disponibilité Immédiate')}
                  </div>
                  <h3 className="font-['Archivo_Narrow'] text-2xl font-bold">
                    Pelles hydrauliques CAT & Komatsu
                  </h3>
                  <p className="text-xs text-white/80 mt-1">
                    Prêtes pour déploiement immédiat à Kolwezi, Lubumbashi et Kinshasa.
                  </p>
                </div>
              </div>

              {/* Floating Assurance Card */}
              <div className="absolute -bottom-5 -left-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#E2E8F0] shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-xl">verified_user</span>
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-[#0F172A]">{t('features.billing.title', 'Contrats & Assurances B2B')}</div>
                  <div className="text-[10px] text-[#64748B]">{t('hero.operatorIncluded', 'Opérateurs certifiés & suivi GPS')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 SECTION RÉCEMMENT CONSULTÉS HORS-LIGNE (LOCALSTORAGE) */}
      {recentlyViewed && recentlyViewed.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-4 md:px-8 w-full -mt-2">
          <RecentlyViewedBar
            items={recentlyViewed}
            onSelectEquipment={onSelectEquipment}
            onClearHistory={onClearRecentlyViewed}
          />
        </section>
      )}

      {/* 2. SECTION CATÉGORIES D'ÉQUIPEMENTS */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A] font-mono">
              PARC DE MACHINES
            </span>
            <h2 className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight mt-1">
              {t('cat.all', "Catégories d'équipements")}
            </h2>
          </div>
          <button
            onClick={() => onNavigateToCatalog('all')}
            className="text-xs font-bold uppercase tracking-wider text-[#16A34A] hover:text-[#15803D] flex items-center gap-1 cursor-pointer group"
          >
            <span>{t('hero.exploreCatalog', 'Voir tout le catalogue')}</span>
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mainCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigateToCatalog(cat.id)}
              className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between p-5 text-left relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#DCFCE7] to-[#BBF7D0] text-[#16A34A] flex items-center justify-center border border-[#86EFAC]/30 group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                </div>
                <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-full bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B]">
                  {cat.count}
                </span>
              </div>

              <div className="mb-4">
                <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] group-hover:text-[#16A34A] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{cat.subtitle}</p>
              </div>

              <div className="relative h-28 w-full rounded-2xl overflow-hidden bg-[#F8FAF8] border border-[#E2E8F0]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECTION COMMENT ÇA MARCHE (ÉTAPES) */}
      <section
        id="how-it-works-section"
        className="w-full bg-[#F1F8F3] py-14 px-4 md:px-8 border-y border-[#E2E8F0]"
      >
        <div className="max-w-[1280px] mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A] font-mono">
            PROCESSUS SIMPLE & SÉCURISÉ
          </span>
          <h2 className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight mt-1 mb-10">
            {t('how.title', 'Comment ça marche sur Mobilo RDC ?')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm flex flex-col relative group hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white flex items-center justify-center font-black font-['Archivo_Narrow'] text-xl mb-4 shadow-md shadow-[#16A34A]/25">
                {t('how.step1.num', '01')}
              </div>
              <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A] mb-2">
                {t('how.step1.title', 'Rechercher & Choisir')}
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {t('how.step1.desc', 'Explorez notre catalogue géolocalisé selon vos besoins de puissance, tonnage ou capacité à Kinshasa, Lubumbashi, Kolwezi ou Matadi.')}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm flex flex-col relative group hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white flex items-center justify-center font-black font-['Archivo_Narrow'] text-xl mb-4 shadow-md shadow-[#16A34A]/25">
                {t('how.step2.num', '02')}
              </div>
              <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A] mb-2">
                {t('how.step2.title', 'Réserver en Ligne')}
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {t('how.step2.desc', 'Sélectionnez vos dates de chantier, ajoutez un opérateur qualifié si besoin, et validez le devis instantané avec contrat certifié.')}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm flex flex-col relative group hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white flex items-center justify-center font-black font-['Archivo_Narrow'] text-xl mb-4 shadow-md shadow-[#16A34A]/25">
                {t('how.step3.num', '03')}
              </div>
              <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A] mb-2">
                {t('how.step3.title', 'Livraison & Restitution Mobilo')}
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {t('how.step3.desc', 'Mobilo se charge de récupérer la machine chez le propriétaire, de la transporter en porte-char sur votre chantier et de la restituer en fin de mission.')}
              </p>
            </div>
          </div>

          {/* Focal Point Reassurance Banner */}
          <div className="mt-8 bg-[#0F172A] text-white p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#15803D] flex items-center justify-center text-white shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-3xl">hub</span>
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#86EFAC]">
                  Guichet Unique Exclusif RDC
                </span>
                <h3 className="font-['Archivo_Narrow'] text-2xl font-black text-white">
                  Mobilo est votre interlocuteur unique : zéro contact avec le propriétaire
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-2xl leading-relaxed">
                  Mobilo gère le propriétaire en coulisses : nous récupérons l'engin, effectuons le contrôle technique contradictoire, organisons le convoi porte-char vers votre chantier et assurons le rapatriement en fin de location.
                </p>
              </div>
            </div>

            <button
              onClick={() => onOpenFocalPoint && onOpenFocalPoint()}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#16A34A]/25 hover:shadow-xl transition-all cursor-pointer flex items-center gap-2 shrink-0 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg">support_agent</span>
              <span>{t('details.focalPoint', 'Échanger avec mon Représentant Mobilo')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. GRILLE DES VÉHICULES & ENGINS POPULAIRES */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A] font-mono">
              SÉLECTION VÉRIFIÉE
            </span>
            <h2 className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black text-[#0F172A] tracking-tight mt-1">
              {t('catalog.title', 'Équipements les plus demandés')}
            </h2>
          </div>
          <button
            onClick={() => onNavigateToCatalog('all')}
            className="text-xs font-bold uppercase tracking-wider text-[#16A34A] hover:text-[#15803D] flex items-center gap-1 cursor-pointer group"
          >
            <span>{t('hero.exploreCatalog', 'Explorer les 150+ machines')}</span>
            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularEquipments.map((eq) => (
            <div
              key={eq.id}
              onClick={() => onSelectEquipment(eq)}
              className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden flex flex-col hover:shadow-xl transition-all cursor-pointer group shadow-xs"
            >
              {/* Image Container */}
              <div className="relative h-48 w-full bg-[#F8FAF8] overflow-hidden">
                <img
                  src={eq.images[0]}
                  alt={eq.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#16A34A] border border-[#E2E8F0]">
                  {eq.categoryLabel}
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#16A34A] border border-[#E2E8F0] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                  {t('card.available', 'Dispo')}
                </div>
              </div>

              {/* Body Details */}
              <div className="p-5 flex-1 flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#64748B] mb-1 font-medium">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px] text-[#16A34A]">location_on</span>
                      <span>{eq.location}</span>
                    </span>
                    <span className="flex items-center gap-1 font-bold text-[#0F172A]">
                      <span className="material-symbols-outlined text-[12px] text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                      {eq.rating} ({eq.reviewCount || 24})
                    </span>
                  </div>
                  <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] group-hover:text-[#16A34A] transition-colors line-clamp-1">
                    {eq.title}
                  </h3>
                  <div className="text-xs text-[#64748B] mt-0.5 font-medium">{eq.typeLabel}</div>
                </div>

                {/* Price and CTA */}
                <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div>
                    <div className="font-['Archivo_Narrow'] text-2xl font-black text-[#16A34A]">
                      ${eq.dailyRate}
                    </div>
                    <div className="text-[10px] text-[#64748B] font-medium">{t('search.priceDay', '/ jour')}</div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEquipment(eq);
                    }}
                    className="px-3.5 py-2 rounded-2xl bg-[#DCFCE7] text-[#16A34A] hover:bg-[#16A34A] hover:text-white font-bold text-xs transition-all cursor-pointer"
                  >
                    {t('card.details', 'Voir détails')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TÉMOIGNAGES CLIENTS & ENTREPRISES EN RDC */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8 w-full">
        <div className="bg-gradient-to-br from-[#16A34A] via-[#15803D] to-[#0E6228] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          {/* Subtle Background Pattern */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0] font-mono">
              CONFIANCE B2B EN RDC
            </span>
            <h2 className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black mt-2 mb-8">
              {t('features.title', 'Ils bâtissent la RDC avec Mobilo')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15">
                <div className="flex text-amber-300 text-sm mb-3">★★★★★</div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-4">
                  « Pour notre chantier minier à Kolwezi, Mobilo RDC nous a livré 3 pelles CAT 336 en moins de 48 heures. Fiabilité exemplaire et facturation claire en USD. »
                </p>
                <div className="font-bold text-sm">Gaston M.</div>
                <div className="text-[11px] text-white/70">Directeur des Opérations, Katanga Mining Services</div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15">
                <div className="flex text-amber-300 text-sm mb-3">★★★★★</div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-4">
                  « La location saisonnière de 4 tracteurs John Deere nous a permis d'optimiser notre campagne de maïs dans le Grand Bandundu sans immobilisation lourde de capital. »
                </p>
                <div className="font-bold text-sm">Aimé Kalala</div>
                <div className="text-[11px] text-white/70">Coopérative Agro-Pastorale du Bandundu</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 BANNIÈRE LOUEURS & PROPRIÉTAIRES D'ENGINS */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8 w-full">
        <div className="bg-white border-2 border-[#16A34A]/30 rounded-3xl p-6 sm:p-10 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="flex-1 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] font-mono text-xs uppercase tracking-wider font-bold mb-3">
              <span className="material-symbols-outlined text-sm">monetization_on</span>
              Espace Propriétaires & Concessionnaires
            </span>
            <h2 className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black text-[#0F172A] leading-tight">
              Vous possédez des engins de BTP, camions ou tracteurs en RDC ?
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2 leading-relaxed max-w-2xl">
              Rejoignez le réseau Mobilo RDC pour rentabiliser votre flotte de machines auprès de centaines d'entreprises minières, agricoles et de construction certifiées.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-bold text-[#0F172A] mt-4">
              <span className="flex items-center gap-1.5 bg-[#F8FAF8] px-3 py-1.5 rounded-xl border border-[#E2E8F0]">
                <span className="material-symbols-outlined text-[#16A34A] text-base">check_circle</span>
                Paiements sécurisés en USD
              </span>
              <span className="flex items-center gap-1.5 bg-[#F8FAF8] px-3 py-1.5 rounded-xl border border-[#E2E8F0]">
                <span className="material-symbols-outlined text-[#16A34A] text-base">check_circle</span>
                Contrats B2B automatisés
              </span>
              <span className="flex items-center gap-1.5 bg-[#F8FAF8] px-3 py-1.5 rounded-xl border border-[#E2E8F0]">
                <span className="material-symbols-outlined text-[#16A34A] text-base">check_circle</span>
                Assurance tous risques incluse
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
            <button
              id="btn-home-add-equipment"
              onClick={onOpenAddEquipment || (() => onNavigateToCatalog())}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-sm font-bold shadow-lg shadow-[#16A34A]/25 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>{t('nav.listEquipment', 'Mettre mon engin en location')}</span>
            </button>
            <button
              id="btn-home-create-provider-account"
              onClick={() => onOpenAuth ? onOpenAuth('signup') : onNavigateToCatalog()}
              className="px-6 py-3.5 rounded-2xl bg-[#F8FAF8] hover:bg-white text-[#0F172A] border border-[#E2E8F0] hover:border-[#16A34A] text-sm font-bold shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg text-[#16A34A]">person_add</span>
              <span>{t('nav.signUp', 'Créer un compte')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 6. FOOTER COMPLET DE MOBILO RDC */}
      <footer className="w-full bg-[#0F172A] text-white pt-14 pb-8 px-4 md:px-8 mt-6">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left pb-12 border-b border-white/10">
          {/* Col 1: Brand & Presentation */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Logo size="lg" textColor="#FFFFFF" />
            <p className="text-xs text-white/70 leading-relaxed max-w-sm">
              {t('footer.about', 'Mobilo RDC est la première plateforme B2B de mise en relation et de location sécurisée d’engins lourds, camions et véhicules industriels en République Démocratique du Congo.')}
            </p>
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#86EFAC]">Hotline 24/7 :</span>
                <a href="tel:+243810000000" className="text-xs font-bold text-white hover:text-[#22C55E]">
                  +243 81 000 0000
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#86EFAC]">WhatsApp RDC :</span>
                <a
                  href="https://wa.me/243810000000?text=Bonjour%20Mobilo%20RDC,%20je%20souhaite%20louer%20un%20engin"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#25D366] hover:underline inline-flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">forum</span>
                  <span>+243 81 000 0000 (Chat WhatsApp)</span>
                </a>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-bold text-white/80 block mb-1.5 uppercase tracking-wider">
                {t('nav.language', 'Langue')} / Language / 语言
              </span>
              <LanguageSelector variant="compact" className="bg-white/10 text-white border-white/20 hover:bg-white/20" />
            </div>
          </div>

          {/* Col 2: Catégories */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-['Archivo_Narrow'] text-base font-bold text-white tracking-wider uppercase mb-1">
              {t('footer.categories', 'Catégories')}
            </h4>
            <button
              onClick={() => onNavigateToCatalog('camions')}
              className="text-xs text-white/70 hover:text-white text-left transition-colors cursor-pointer"
            >
              {t('cat.camions', 'Camions & Bennes')}
            </button>
            <button
              onClick={() => onNavigateToCatalog('tracteurs')}
              className="text-xs text-white/70 hover:text-white text-left transition-colors cursor-pointer"
            >
              {t('cat.tracteurs', 'Tracteurs Agricoles')}
            </button>
            <button
              onClick={() => onNavigateToCatalog('bus')}
              className="text-xs text-white/70 hover:text-white text-left transition-colors cursor-pointer"
            >
              {t('cat.bus', 'Bus de Transport')}
            </button>
            <button
              onClick={() => onNavigateToCatalog('engins_btp')}
              className="text-xs text-white/70 hover:text-white text-left transition-colors cursor-pointer"
            >
              {t('cat.engins_btp', 'Engins de BTP & Grues')}
            </button>
          </div>

          {/* Col 3: Agences en RDC */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-['Archivo_Narrow'] text-base font-bold text-white tracking-wider uppercase mb-1">
              {t('footer.offices', 'Agences en RDC')}
            </h4>
            <span className="text-xs text-white/70">{t('footer.kinshasa', 'Kinshasa : Gombe, Bd du 30 Juin')}</span>
            <span className="text-xs text-white/70">{t('footer.lubumbashi', 'Lubumbashi : Av. Moero, C/ Lubumbashi')}</span>
            <span className="text-xs text-white/70">{t('footer.kolwezi', 'Kolwezi : Av. Laurent Désiré Kabila')}</span>
            <span className="text-xs text-white/70">Matadi (Kongo-Central)</span>
          </div>

          {/* Col 4: Liens utiles & Contact */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-['Archivo_Narrow'] text-base font-bold text-white tracking-wider uppercase mb-1">
              {t('footer.quickLinks', 'Support & Légal')}
            </h4>
            <button
              onClick={() => onOpenChat()}
              className="text-xs text-white/70 hover:text-white text-left transition-colors cursor-pointer"
            >
              {t('nav.aiAssistant', 'Assistance Technique')}
            </button>
            <span className="text-xs text-white/70">Conditions de location B2B</span>
            <span className="text-xs text-white/70">Assurances & Dépannage</span>
            <span className="text-xs text-white/70">Facturation conforme DGI</span>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/50 gap-3">
          <div>© {new Date().getFullYear()} Mobilo RDC. {t('footer.rights', 'Tous droits réservés.')}</div>
          <div className="flex gap-4">
            <span>Kinshasa</span>
            <span>•</span>
            <span>Lubumbashi</span>
            <span>•</span>
            <span>Kolwezi</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
