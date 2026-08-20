import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export type ScreenType = 'home' | 'catalog' | 'bookings' | 'account' | 'detail';

interface BottomNavBarProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentScreen,
  onNavigate,
}) => {
  const { t } = useLanguage();

  return (
    <nav
      role="navigation"
      aria-label="Navigation Principale Mobile"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F8FAF8]/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-2 flex justify-around items-center h-16 shadow-lg"
    >
      {/* Home / Explorer */}
      <button
        id="nav-btn-home"
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center w-14 h-full cursor-pointer transition-colors ${
          currentScreen === 'home'
            ? 'text-[#16A34A] font-bold'
            : 'text-[#64748B] hover:text-[#0F172A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[24px]"
          style={{ fontVariationSettings: currentScreen === 'home' ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="text-[10px] font-mono tracking-tight">{t('nav.home', 'Accueil')}</span>
      </button>

      {/* Catalogue */}
      <button
        id="nav-btn-catalog"
        onClick={() => onNavigate('catalog')}
        className={`flex flex-col items-center justify-center w-14 h-full cursor-pointer transition-colors ${
          currentScreen === 'catalog'
            ? 'text-[#16A34A] font-bold'
            : 'text-[#64748B] hover:text-[#0F172A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[24px]"
          style={{ fontVariationSettings: currentScreen === 'catalog' ? "'FILL' 1" : "'FILL' 0" }}
        >
          grid_view
        </span>
        <span className="text-[10px] font-mono tracking-tight">{t('nav.catalog', 'Catalogue')}</span>
      </button>

      {/* Bookings / Mes Réservations */}
      <button
        id="nav-btn-bookings"
        onClick={() => onNavigate('bookings')}
        className={`flex flex-col items-center justify-center w-14 h-full cursor-pointer transition-colors ${
          currentScreen === 'bookings'
            ? 'text-[#16A34A] font-bold'
            : 'text-[#64748B] hover:text-[#0F172A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[24px]"
          style={{ fontVariationSettings: currentScreen === 'bookings' ? "'FILL' 1" : "'FILL' 0" }}
        >
          history
        </span>
        <span className="text-[10px] font-mono tracking-tight">{t('nav.myBookings', 'Réservations')}</span>
      </button>

      {/* Account / Compte */}
      <button
        id="nav-btn-account"
        onClick={() => onNavigate('account')}
        className={`relative flex flex-col items-center justify-center w-14 h-full cursor-pointer transition-colors ${
          currentScreen === 'account'
            ? 'text-[#16A34A] font-bold'
            : 'text-[#64748B] hover:text-[#0F172A]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[24px]"
          style={{ fontVariationSettings: currentScreen === 'account' ? "'FILL' 1" : "'FILL' 0" }}
        >
          account_circle
        </span>
        <span className="absolute top-2 right-3 w-2 h-2 rounded-full bg-[#16A34A] ring-2 ring-white"></span>
        <span className="text-[10px] font-mono tracking-tight">{t('nav.myAccount', 'Compte')}</span>
      </button>
    </nav>
  );
};
