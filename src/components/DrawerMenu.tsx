import React from 'react';
import { ScreenType } from './BottomNavBar';
import { UserProfile } from '../types';
import { Logo } from './Logo';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  user: UserProfile | null;
  onOpenSupport: () => void;
  onOpenFocalPoint?: () => void;
  onOpenPaymentMethods: () => void;
  onOpenPersonalDetails: () => void;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  onOpenAddEquipment?: () => void;
  onLogout?: () => void;
}

export const DrawerMenu: React.FC<DrawerMenuProps> = ({
  isOpen,
  onClose,
  currentScreen,
  onNavigate,
  user,
  onOpenSupport,
  onOpenFocalPoint,
  onOpenPaymentMethods,
  onOpenPersonalDetails,
  onOpenAuth,
  onOpenAddEquipment,
  onLogout,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const handleNavClick = (screen: ScreenType) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div className="relative w-80 max-w-[85vw] bg-white h-full flex flex-col z-10 shadow-2xl border-r border-[#E2E8F0] overflow-y-auto">
        {/* Header with Logo and Close */}
        <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAF8]">
          <Logo size="md" />

          <button
            id="btn-close-drawer"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="w-9 h-9 rounded-2xl bg-white border border-[#E2E8F0] text-[#0F172A] flex items-center justify-center hover:bg-[#DCFCE7] hover:text-[#16A34A] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Dedicated Language Selector Tab */}
        <div className="px-4 pt-3.5 pb-2 border-b border-[#E2E8F0]/60 bg-[#F8FAF8]/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] flex items-center gap-1">
              <span className="material-symbols-outlined text-xs text-[#16A34A]">language</span>
              <span>{t('nav.language', 'Langue')} / Language / 语言</span>
            </span>
          </div>
          <LanguageSelector variant="tabs" className="w-full justify-between" />
        </div>

        {/* User Mini Card (or Guest Login Card) */}
        {user ? (
          <div className="p-4 m-4 bg-[#F8FAF8] rounded-2xl border border-[#E2E8F0] flex flex-col gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#E2E8F0] shrink-0">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-['Archivo_Narrow'] text-base font-bold text-[#0F172A] truncate">
                  {user.name}
                </div>
                <div className="text-[11px] text-[#64748B] truncate">{user.company}</div>
                <div className="text-[10px] text-[#16A34A] font-bold mt-0.5">
                  {user.role}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#E2E8F0]">
              <button
                id="btn-drawer-switch-account"
                onClick={() => {
                  onClose();
                  if (onOpenAuth) onOpenAuth('signin');
                }}
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] hover:text-[#16A34A] hover:border-[#16A34A] text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                title="Changer de compte"
              >
                <span className="material-symbols-outlined text-sm text-[#64748B]">sync_alt</span>
                <span>{t('nav.changeAccount', 'Changer')}</span>
              </button>

              <button
                id="btn-drawer-logout-top"
                onClick={() => {
                  onClose();
                  if (onLogout) onLogout();
                }}
                className="py-1.5 px-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                title="Se déconnecter"
              >
                <span className="material-symbols-outlined text-sm">logout</span>
                <span>{t('nav.logout', 'Déconnexion')}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 m-4 bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] rounded-2xl border border-[#86EFAC] flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">account_circle</span>
              </div>
              <div>
                <div className="text-xs font-bold text-[#0F172A]">{t('account.notConnected', 'Espace Non Connecté')}</div>
                <div className="text-[10px] text-[#15803D]">{t('account.accessRentals', 'Accédez à vos locations & contrats')}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <button
                id="btn-drawer-guest-login"
                onClick={() => {
                  onClose();
                  if (onOpenAuth) onOpenAuth('signin');
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-all cursor-pointer text-center"
              >
                {t('nav.signIn', 'Connexion')}
              </button>

              <button
                id="btn-drawer-guest-signup"
                onClick={() => {
                  onClose();
                  if (onOpenAuth) onOpenAuth('signup');
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-[#F8FAF8] text-[#0F172A] text-xs font-bold border border-[#86EFAC] transition-all cursor-pointer text-center"
              >
                {t('nav.signUp', "S'inscrire")}
              </button>
            </div>
          </div>
        )}

        {/* Action: Mettre en location */}
        <div className="px-4 mb-2">
          <button
            onClick={() => {
              onClose();
              if (onOpenAddEquipment) onOpenAddEquipment();
            }}
            className="w-full py-2.5 px-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-md shadow-[#16A34A]/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span>{t('nav.listEquipment', 'Mettre un engin en location')}</span>
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-4 flex flex-col gap-1.5">
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] px-3 py-1">
            Navigation
          </div>

          <button
            onClick={() => handleNavClick('home')}
            className={`flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer ${
              currentScreen === 'home'
                ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold shadow-md shadow-[#16A34A]/25'
                : 'text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-xl">home</span>
            <span className="text-sm font-medium">{t('nav.home', 'Accueil')}</span>
          </button>

          <button
            onClick={() => handleNavClick('catalog')}
            className={`flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer ${
              currentScreen === 'catalog'
                ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold shadow-md shadow-[#16A34A]/25'
                : 'text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-xl">grid_view</span>
            <span className="text-sm font-medium">{t('nav.catalog', 'Catalogue')}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              if (onOpenFocalPoint) {
                onOpenFocalPoint();
              } else {
                handleNavClick('bookings');
              }
            }}
            className="flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer bg-[#0F172A] text-white hover:bg-black shadow-xs"
          >
            <span className="material-symbols-outlined text-xl text-[#22C55E]">hub</span>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">{t('details.focalPoint', 'Point Focal Mobilo')}</span>
              <span className="text-[10px] text-[#86EFAC]">{t('how.step3.title', 'Suivi Livraison & Restitution')}</span>
            </div>
          </button>

          <button
            onClick={() => handleNavClick('bookings')}
            className={`flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer ${
              currentScreen === 'bookings'
                ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold shadow-md shadow-[#16A34A]/25'
                : 'text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-xl">history</span>
            <span className="text-sm font-medium">{t('account.renterTab', 'Mes Réservations & Contrats')}</span>
          </button>

          <button
            onClick={() => handleNavClick('account')}
            className={`flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer ${
              currentScreen === 'account'
                ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold shadow-md shadow-[#16A34A]/25'
                : 'text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-xl">account_circle</span>
            <span className="text-sm font-medium">{t('nav.myAccount', 'Mon Compte')}</span>
          </button>

          <div className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] px-3 py-2 mt-2">
            Gestion & Services
          </div>

          <button
            onClick={() => {
              onClose();
              if (onOpenAuth) onOpenAuth('signup');
            }}
            className="flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[#0F172A] hover:bg-[#F8FAF8] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-[#16A34A]">person_add</span>
            <span className="text-xs font-medium">{t('nav.signUp', 'Créer un nouveau compte')}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenPersonalDetails();
            }}
            className="flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[#0F172A] hover:bg-[#F8FAF8] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-[#16A34A]">badge</span>
            <span className="text-xs font-medium">{t('account.personalInfo', 'Profil & Entreprise')}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenPaymentMethods();
            }}
            className="flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[#0F172A] hover:bg-[#F8FAF8] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-[#16A34A]">account_balance_wallet</span>
            <span className="text-xs font-medium">{t('account.paymentMethods', 'Paiements & Mobile Money')}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenSupport();
            }}
            className="flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[#0F172A] hover:bg-[#F8FAF8] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg text-[#16A34A]">support_agent</span>
            <span className="text-xs font-medium">{t('account.support', 'Support 24/7 & Assistance')}</span>
          </button>

          {user && (
            <button
              id="btn-drawer-logout-bottom"
              onClick={() => {
                onClose();
                if (onLogout) onLogout();
              }}
              className="flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-red-600 hover:bg-red-50 hover:text-red-700 transition-all cursor-pointer mt-1"
            >
              <span className="material-symbols-outlined text-lg text-red-500">logout</span>
              <span className="text-xs font-bold">{t('nav.logout', 'Se déconnecter')}</span>
            </button>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-[#E2E8F0] bg-[#F8FAF8]">
          <div className="text-xs font-bold text-[#0F172A]">Mobilo RDC v2.4</div>
          <div className="text-[10px] text-[#64748B] mt-0.5">Kinshasa • Lubumbashi • Kolwezi</div>
        </div>
      </div>
    </div>
  );
};
