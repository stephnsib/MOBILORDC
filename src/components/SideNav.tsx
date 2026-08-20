import React from 'react';
import { ScreenType } from './BottomNavBar';
import { UserProfile } from '../types';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';

interface SideNavProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  onOpenSupport: () => void;
  onOpenFocalPoint?: () => void;
  onOpenAddEquipment?: () => void;
  user?: UserProfile | null;
  onLogout?: () => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
}

export const SideNav: React.FC<SideNavProps> = ({
  currentScreen,
  onNavigate,
  onOpenSupport,
  onOpenFocalPoint,
  onOpenAddEquipment,
  user,
  onLogout,
  onOpenAuth,
}) => {
  const { t } = useLanguage();

  return (
    <aside className="hidden md:flex fixed top-16 left-0 h-[calc(100vh-64px)] w-64 flex-col bg-white border-r border-[#E2E8F0] p-5 gap-2.5 z-30 shadow-2xs overflow-y-auto">
      {/* Language Selector Tab in SideNav */}
      <div className="mb-2 pb-3 border-b border-[#E2E8F0]/80">
        <div className="flex items-center justify-between text-[11px] uppercase font-bold tracking-wider text-[#64748B] px-1 mb-1.5">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-xs text-[#16A34A]">language</span>
            <span>{t('nav.language', 'Langue')}</span>
          </span>
        </div>
        <LanguageSelector variant="compact" className="w-full justify-between" />
      </div>

      <div className="text-[11px] uppercase font-bold tracking-wider text-[#64748B] px-2 mb-1">
        Menu Principal
      </div>

      <button
        id="sidenav-btn-home"
        onClick={() => onNavigate('home')}
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all cursor-pointer w-full ${
          currentScreen === 'home'
            ? 'text-white font-bold bg-gradient-to-r from-[#22C55E] to-[#15803D] shadow-md shadow-[#16A34A]/25'
            : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentScreen === 'home' ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="text-[14px]">{t('nav.home', 'Accueil')}</span>
      </button>

      <button
        id="sidenav-btn-catalog"
        onClick={() => onNavigate('catalog')}
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all cursor-pointer w-full ${
          currentScreen === 'catalog'
            ? 'text-white font-bold bg-gradient-to-r from-[#22C55E] to-[#15803D] shadow-md shadow-[#16A34A]/25'
            : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentScreen === 'catalog' ? "'FILL' 1" : "'FILL' 0" }}
        >
          grid_view
        </span>
        <span className="text-[14px]">{t('nav.catalog', 'Catalogue')}</span>
      </button>

      <button
        id="sidenav-btn-focal-point"
        onClick={onOpenFocalPoint || (() => onNavigate('bookings'))}
        className="flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-all cursor-pointer w-full bg-[#0F172A] text-white hover:bg-black shadow-xs group"
      >
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[20px] text-[#22C55E]">
            hub
          </span>
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-white">Point Focal Mobilo</span>
            <span className="text-[9px] text-[#86EFAC]">Livraison & Restitution</span>
          </div>
        </div>
        <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></span>
      </button>

      <button
        id="sidenav-btn-bookings"
        onClick={() => onNavigate('bookings')}
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all cursor-pointer w-full ${
          currentScreen === 'bookings'
            ? 'text-white font-bold bg-gradient-to-r from-[#22C55E] to-[#15803D] shadow-md shadow-[#16A34A]/25'
            : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
        }`}
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: currentScreen === 'bookings' ? "'FILL' 1" : "'FILL' 0" }}
        >
          history
        </span>
        <span className="text-[14px]">{t('account.renterTab', 'Mes Réservations')}</span>
      </button>

      <button
        id="sidenav-btn-account"
        onClick={() => onNavigate('account')}
        className={`flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-all cursor-pointer w-full ${
          currentScreen === 'account'
            ? 'text-white font-bold bg-gradient-to-r from-[#22C55E] to-[#15803D] shadow-md shadow-[#16A34A]/25'
            : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className="material-symbols-outlined text-[20px]"
            style={{ fontVariationSettings: currentScreen === 'account' ? "'FILL' 1" : "'FILL' 0" }}
          >
            account_circle
          </span>
          <span className="text-[14px]">{t('nav.myAccount', 'Mon Compte')}</span>
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            currentScreen === 'account'
              ? 'bg-white/20 text-white'
              : 'bg-[#DCFCE7] text-[#16A34A]'
          }`}
        >
          2 notifs
        </span>
      </button>

      {/* Loueurs / Propriétaires CTA */}
      <div className="pt-2">
        <button
          id="sidenav-btn-publish-equipment"
          onClick={onOpenAddEquipment || (() => onNavigate('account'))}
          className="w-full p-3 rounded-2xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border border-[#86EFAC] hover:border-[#16A34A] text-left transition-all cursor-pointer group shadow-2xs"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] mb-1">
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span>{t('nav.listEquipment', 'Mettre en location')}</span>
          </div>
          <div className="text-[10px] text-[#0F172A]/80 leading-snug">
            Proposez vos engins & camions aux entreprises en RDC
          </div>
        </button>
      </div>

      <div className="mt-1 pt-2 border-t border-[#E2E8F0]">
        <div className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] px-2 mb-1.5">
          Statistiques Flotte RDC
        </div>
        <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0] flex flex-col gap-1.5 shadow-2xs">
          <div className="flex justify-between text-[11px] text-[#64748B]">
            <span>Engins actifs :</span>
            <span className="text-[#16A34A] font-bold">142</span>
          </div>
          <div className="flex justify-between text-[11px] text-[#64748B]">
            <span>Dispo Katanga :</span>
            <span className="text-[#0F172A] font-bold">89%</span>
          </div>
          <div className="flex justify-between text-[11px] text-[#64748B]">
            <span>Dispo Kinshasa :</span>
            <span className="text-[#0F172A] font-bold">94%</span>
          </div>
        </div>
      </div>

      {/* Déconnexion / Connexion Quick Trigger */}
      {user ? (
        <button
          id="sidenav-btn-logout"
          onClick={() => {
            if (onLogout) {
              onLogout();
            } else {
              window.dispatchEvent(new CustomEvent('open-logout'));
            }
          }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-left text-red-600 hover:bg-red-50 hover:text-red-700 transition-all cursor-pointer w-full border border-transparent hover:border-red-200 shrink-0"
        >
          <span className="material-symbols-outlined text-[20px] text-red-500">
            logout
          </span>
          <span className="text-xs font-bold">{t('nav.logout', 'Se déconnecter')}</span>
        </button>
      ) : (
        <button
          id="sidenav-btn-login"
          onClick={() => (onOpenAuth ? onOpenAuth('signin') : onNavigate('account'))}
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl text-left text-[#16A34A] bg-[#DCFCE7]/60 hover:bg-[#DCFCE7] transition-all cursor-pointer w-full border border-[#86EFAC]/40 shrink-0"
        >
          <span className="material-symbols-outlined text-[20px] text-[#16A34A]">
            login
          </span>
          <span className="text-xs font-bold">{t('nav.signIn', 'Se connecter')}</span>
        </button>
      )}

      <button
        id="sidenav-btn-support"
        onClick={onOpenSupport}
        className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-[#DCFCE7] to-[#BBF7D0] border border-[#86EFAC]/40 text-[#0F172A] hover:shadow-md transition-all cursor-pointer w-full mt-auto shrink-0"
      >
        <div className="w-8 h-8 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shadow-xs">
          <span className="material-symbols-outlined text-lg">
            support_agent
          </span>
        </div>
        <div className="flex flex-col text-left">
          <span className="text-xs font-bold text-[#0F172A]">Support 24/7 RDC</span>
          <span className="text-[10px] text-[#15803D] font-bold">+243 81 000 0000</span>
        </div>
      </button>
    </aside>
  );
};

