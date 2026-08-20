import React from 'react';
import { ScreenType } from './BottomNavBar';
import { Logo } from './Logo';
import { UserProfile } from '../types';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';

interface TopAppBarProps {
  onToggleMenu: () => void;
  onOpenSearch: () => void;
  activeScreen: ScreenType;
  selectedCity?: string;
  onSelectCity?: (city: string) => void;
  user?: UserProfile | null;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  onOpenAddEquipment?: () => void;
  onLogout?: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  onToggleMenu,
  onOpenSearch,
  activeScreen,
  user,
  onOpenAuth,
  onOpenAddEquipment,
  onLogout,
}) => {
  const { t } = useLanguage();

  const navigateTo = (screen: ScreenType) => {
    window.dispatchEvent(new CustomEvent('navigate-to', { detail: screen }));
  };

  const scrollToHowItWorks = () => {
    if (activeScreen !== 'home') {
      window.dispatchEvent(new CustomEvent('navigate-to', { detail: 'home' }));
      setTimeout(() => {
        const el = document.getElementById('how-it-works-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('how-it-works-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const footer = document.querySelector('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.dispatchEvent(new CustomEvent('open-chat'));
    }
  };

  return (
    <header className="fixed top-0 w-full z-40 border-b border-[#E2E8F0] bg-[#F8FAF8]/95 backdrop-blur-md">
      <div className="flex justify-between items-center px-3 sm:px-4 md:px-6 h-16 w-full max-w-[1280px] mx-auto gap-2">
        {/* Left: Mobile Drawer Trigger + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            id="btn-main-menu"
            aria-label="Menu Principal"
            onClick={onToggleMenu}
            className="md:hidden w-10 h-10 bg-white rounded-2xl shadow-xs flex items-center justify-center border border-[#E2E8F0] text-[#0F172A] hover:text-[#16A34A] hover:shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </button>

          <button
            onClick={() => navigateTo('home')}
            className="cursor-pointer text-left shrink-0"
          >
            <Logo size="md" />
          </button>
        </div>

        {/* Center: Desktop Navigation Links (Accueil, Catalogue, Comment ça marche, Contact) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <button
            onClick={() => navigateTo('home')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'home'
                ? 'bg-white text-[#16A34A] shadow-xs border border-[#E2E8F0]'
                : 'text-[#0F172A]/80 hover:text-[#16A34A] hover:bg-white/60'
            }`}
          >
            {t('nav.home', 'Accueil')}
          </button>

          <button
            onClick={() => navigateTo('catalog')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeScreen === 'catalog'
                ? 'bg-white text-[#16A34A] shadow-xs border border-[#E2E8F0]'
                : 'text-[#0F172A]/80 hover:text-[#16A34A] hover:bg-white/60'
            }`}
          >
            {t('nav.catalog', 'Catalogue')}
          </button>

          <button
            onClick={scrollToHowItWorks}
            className="px-3 py-1.5 rounded-full text-xs font-bold text-[#0F172A]/80 hover:text-[#16A34A] hover:bg-white/60 transition-all cursor-pointer"
          >
            {t('nav.howItWorks', 'Comment ça marche')}
          </button>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}
            className="px-3 py-1.5 rounded-full text-xs font-bold text-[#16A34A] hover:bg-[#DCFCE7] transition-all cursor-pointer flex items-center gap-1.5 border border-[#86EFAC]/60 bg-[#DCFCE7]/40"
          >
            <span className="material-symbols-outlined text-[15px]">smart_toy</span>
            <span>{t('nav.aiAssistant', 'Assistant IA')}</span>
          </button>

          <button
            onClick={scrollToContact}
            className="px-3 py-1.5 rounded-full text-xs font-bold text-[#0F172A]/80 hover:text-[#16A34A] hover:bg-white/60 transition-all cursor-pointer"
          >
            {t('nav.contact', 'Contact')}
          </button>
        </nav>

        {/* Right: Language Selector, Search, Notifications, Mettre en location, Se connecter / Mon Compte */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Selector Tab / Dropdown */}
          <LanguageSelector variant="dropdown" />

          <button
            id="btn-top-search"
            aria-label="Recherche rapide"
            onClick={onOpenSearch}
            className="w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-2xl shadow-xs flex items-center justify-center border border-[#E2E8F0] text-[#0F172A] hover:text-[#16A34A] hover:border-[#16A34A]/40 active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px] sm:text-[20px]">search</span>
          </button>

          <button
            id="btn-top-notifications"
            aria-label="Notifications"
            onClick={() => navigateTo('account')}
            className="relative w-9 h-9 sm:w-10 sm:h-10 bg-white rounded-2xl shadow-xs flex items-center justify-center border border-[#E2E8F0] text-[#0F172A] hover:text-[#16A34A] hover:border-[#16A34A]/40 active:scale-95 transition-all cursor-pointer"
            title="Notifications des réservations"
          >
            <span className="material-symbols-outlined text-[19px] sm:text-[20px]">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#16A34A] ring-2 ring-white"></span>
          </button>

          {/* Button "Mettre en location" */}
          <button
            id="btn-top-add-equipment"
            onClick={() => {
              if (onOpenAddEquipment) {
                onOpenAddEquipment();
              } else {
                navigateTo('account');
              }
            }}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white border border-[#86EFAC] text-[#16A34A] hover:bg-[#DCFCE7] text-xs font-bold shadow-2xs transition-all cursor-pointer"
            title="Publier un engin ou un véhicule en location"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span>{t('nav.listEquipment', 'Mettre en location')}</span>
          </button>

          {/* Button "Se connecter" ou Profil & Déconnexion */}
          {user ? (
            <div className="inline-flex items-center gap-1">
              <button
                id="btn-top-user-profile"
                onClick={() => navigateTo('account')}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#16A34A]/50 shadow-2xs transition-all cursor-pointer"
                title={`Connecté en tant que ${user.name} (Mon compte)`}
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl overflow-hidden bg-[#DCFCE7] shrink-0 border border-[#86EFAC]/40">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-xs font-bold text-[#0F172A] hidden md:inline-block max-w-[90px] truncate">
                  {user.name.split(' ')[0]}
                </span>
              </button>

              <button
                id="btn-top-logout"
                onClick={() => {
                  if (onLogout) {
                    onLogout();
                  } else {
                    window.dispatchEvent(new CustomEvent('open-logout'));
                  }
                }}
                className="hidden md:flex w-9 h-9 items-center justify-center rounded-2xl bg-white border border-[#E2E8F0] hover:border-red-300 hover:bg-red-50 text-[#64748B] hover:text-red-600 shadow-2xs transition-all cursor-pointer"
                title={t('nav.logout', 'Se déconnecter')}
                aria-label="Déconnexion"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
              </button>
            </div>
          ) : (
            <button
              id="btn-top-signin"
              onClick={() => (onOpenAuth ? onOpenAuth('signin') : navigateTo('account'))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white border border-[#E2E8F0] text-xs font-bold text-[#0F172A] hover:text-[#16A34A] hover:border-[#16A34A]/40 shadow-2xs transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base text-[#16A34A]">person</span>
              <span className="hidden sm:inline">{t('nav.signIn', 'Se connecter')}</span>
            </button>
          )}

          {/* Primary Action Button "Louer" */}
          <button
            id="btn-top-rent-now"
            onClick={() => navigateTo('catalog')}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
              key
            </span>
            <span>{t('nav.rent', 'Louer')}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

