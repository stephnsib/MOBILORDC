import React, { useState } from 'react';
import { Booking, UserProfile, AppNotification, NotificationStatus, Equipment } from '../types';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { LanguageSelector } from './LanguageSelector';
import { useLanguage } from '../context/LanguageContext';

interface AccountScreenProps {
  user: UserProfile | null;
  bookings: Booking[];
  equipments: Equipment[];
  onOpenReportIssue: (booking: Booking) => void;
  onDownloadInvoice: (booking: Booking) => void;
  onOpenPaymentMethods: () => void;
  onOpenPersonalDetails: () => void;
  onOpenSupport: () => void;
  onNavigateToCatalog: () => void;
  onOpenAddEquipment: () => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onLogout?: () => void;
  onOpenFocalPoint?: (booking?: Booking, equipment?: Equipment) => void;
  onToggleEquipmentStatus?: (equipmentId: string) => void;
  onDeleteListedEquipment?: (equipmentId: string) => void;
  onSelectEquipment?: (equipment: Equipment) => void;
}

export const AccountScreen: React.FC<AccountScreenProps> = ({
  user,
  bookings,
  equipments,
  onOpenReportIssue,
  onDownloadInvoice,
  onOpenPaymentMethods,
  onOpenPersonalDetails,
  onOpenSupport,
  onNavigateToCatalog,
  onOpenAddEquipment,
  onOpenAuth,
  onLogout,
  onOpenFocalPoint,
  onToggleEquipmentStatus,
  onDeleteListedEquipment,
  onSelectEquipment,
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'renter' | 'owner' | 'notifications'>(
    user?.activeRole === 'provider' ? 'owner' : 'renter'
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | NotificationStatus>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showLogoutConfirmModal, setShowLogoutConfirmModal] = useState<boolean>(false);

  const activeBookings = bookings.filter((b) => b.status === 'en_cours');
  const pastBookings = bookings.filter((b) => b.status === 'termine');

  // Filter listed equipment by user
  const userListedEquipments = user
    ? equipments.filter(
        (e) =>
          user.listedEquipmentIds?.includes(e.id) ||
          (user.company && e.provider.name.toLowerCase().includes(user.company.toLowerCase())) ||
          (user.name && e.provider.name.toLowerCase().includes(user.name.toLowerCase()))
      )
    : [];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleConfirmLogout = () => {
    setShowLogoutConfirmModal(false);
    if (onLogout) {
      onLogout();
    }
  };

  // If user is not logged in, display the unauthenticated guest view
  if (!user) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-4 pb-24 md:pb-12 flex flex-col gap-8 text-[#0F172A]">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-20 right-6 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 text-xs font-bold flex items-center gap-2 animate-bounce">
            <span className="material-symbols-outlined text-[#22C55E] text-base">info</span>
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Guest Login Banner */}
        <section className="bg-white p-6 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col items-center text-center max-w-2xl mx-auto w-full">
          <div className="w-20 h-20 rounded-3xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center mb-5 shadow-sm border border-[#86EFAC]/40">
            <span className="material-symbols-outlined text-4xl">account_circle</span>
          </div>

          <h2 className="font-['Archivo_Narrow'] text-3xl font-black text-[#0F172A] tracking-tight">
            Espace Compte & Gestion Mobilo
          </h2>
          <p className="text-sm text-[#64748B] mt-2 max-w-md leading-relaxed font-medium">
            Connectez-vous pour suivre vos réservations d'engins, gérer vos contrats de location, télécharger vos factures officielles et mettre vos machines en location.
          </p>

          <div className="mt-4 mb-1">
            <LanguageSelector variant="tabs" />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-7 w-full max-w-md">
            <button
              id="btn-guest-signin"
              onClick={() => onOpenAuth('signin')}
              className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-sm font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">login</span>
              <span>Se connecter</span>
            </button>

            <button
              id="btn-guest-signup"
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-[#F8FAF8] hover:bg-white text-[#0F172A] text-sm font-bold border border-[#E2E8F0] hover:border-[#16A34A] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-2xs"
            >
              <span className="material-symbols-outlined text-lg text-[#16A34A]">person_add</span>
              <span>Créer un compte</span>
            </button>
          </div>

          {/* Quick Demo Acccounts */}
          <div className="mt-8 pt-6 border-t border-[#E2E8F0] w-full text-left">
            <div className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#64748B] mb-3 text-center">
              Comptes Démo en 1-Clic
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => {
                  onOpenAuth('signin');
                }}
                className="p-3.5 rounded-2xl bg-[#F8FAF8] border border-[#E2E8F0] hover:border-[#16A34A] text-left transition-all cursor-pointer group"
              >
                <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#16A34A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-[#16A34A]">construction</span>
                  Jean Kasongo
                </div>
                <div className="text-[11px] text-[#64748B] mt-0.5">Locataire Entreprise BTP (Kinshasa)</div>
              </button>

              <button
                onClick={() => {
                  onOpenAuth('signin');
                }}
                className="p-3.5 rounded-2xl bg-[#F8FAF8] border border-[#E2E8F0] hover:border-[#16A34A] text-left transition-all cursor-pointer group"
              >
                <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#16A34A] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-[#16A34A]">local_shipping</span>
                  Patrick Ilunga
                </div>
                <div className="text-[11px] text-[#64748B] mt-0.5">Loueur & Propriétaire (Lubumbashi)</div>
              </button>
            </div>
          </div>
        </section>

        {/* Shortcuts for guest */}
        <section className="flex flex-col gap-3 max-w-2xl mx-auto w-full">
          <button
            onClick={onOpenSupport}
            className="flex items-center justify-between p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-2xl hover:border-[#16A34A] hover:shadow-xs transition-all cursor-pointer group text-left w-full shadow-2xs"
          >
            <div className="flex items-center gap-3.5 text-[#0F172A]">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">support_agent</span>
              </div>
              <div>
                <div className="text-sm font-bold text-[#0F172A]">Support Technique & Urgence Chantier</div>
                <div className="text-xs text-[#64748B] font-medium">Assistance disponible 24h/24 et 7j/7 en RDC</div>
              </div>
            </div>
            <span className="material-symbols-outlined text-[#64748B] group-hover:text-[#16A34A] transition-colors">
              chevron_right
            </span>
          </button>

          <button
            onClick={onNavigateToCatalog}
            className="flex items-center justify-between p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-2xl hover:border-[#16A34A] hover:shadow-xs transition-all cursor-pointer group text-left w-full shadow-2xs"
          >
            <div className="flex items-center gap-3.5 text-[#0F172A]">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">grid_view</span>
              </div>
              <div>
                <div className="text-sm font-bold text-[#0F172A]">Explorer le Catalogue de Machinerie</div>
                <div className="text-xs text-[#64748B] font-medium">Consulter nos excavatrices, chargeuses, camions et bus</div>
              </div>
            </div>
            <span className="material-symbols-outlined text-[#64748B] group-hover:text-[#16A34A] transition-colors">
              chevron_right
            </span>
          </button>
        </section>
      </div>
    );
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Toutes les notifications ont été marquées comme lues.');
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    showToast('Notification supprimée.');
  };

  const handleSimulateNewNotification = () => {
    const randomStatuses: { type: NotificationStatus; title: string; msg: string }[] = [
      {
        type: 'acceptee',
        title: 'Réservation validée par le loueur',
        msg: 'Le contrat de location pour le Bulldozer Caterpillar D8R a été approuvé. Mise à disposition prévue sous 24h.',
      },
      {
        type: 'en_cours',
        title: 'Suivi de chantier actif',
        msg: 'Le pointage télématique confirme 6h de travail aujourd\'hui sur le site de Kolwezi.',
      },
      {
        type: 'terminee',
        title: 'Clôture de location confirmée',
        msg: 'Restitution effectuée avec succès. Votre attestation de bon retour est prête.',
      },
    ];
    const picked = randomStatuses[Math.floor(Math.random() * randomStatuses.length)];
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      bookingId: 'BK-2023-8841',
      equipmentTitle: 'Engin Industriel Mobilo',
      statusType: picked.type,
      title: picked.title,
      message: picked.msg,
      timestamp: "À l'instant",
      read: false,
      location: 'Kinshasa / Katanga',
    };
    setNotifications((prev) => [newNotif, ...prev]);
    showToast('Nouvelle notification reçue !');
  };

  const filteredNotifications = notifications.filter((n) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'unread') return !n.read;
    return n.statusType === selectedFilter;
  });

  const getStatusBadge = (status: NotificationStatus) => {
    switch (status) {
      case 'acceptee':
        return (
          <span className="bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC] text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono uppercase tracking-wider">
            <span className="material-symbols-outlined text-[13px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              check_circle
            </span>
            Acceptée
          </span>
        );
      case 'en_cours':
        return (
          <span className="bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD] text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] animate-pulse"></span>
            En cours
          </span>
        );
      case 'terminee':
        return (
          <span className="bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 font-mono uppercase tracking-wider">
            <span className="material-symbols-outlined text-[13px]">task_alt</span>
            Terminée
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-4 pb-24 md:pb-12 flex flex-col gap-8 text-[#0F172A]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#0F172A] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/20 text-xs font-bold flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-[#22C55E] text-base">info</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PROFILE HEADER & DUAL MODE ACTIONS                                        */}
      {/* ========================================================================= */}
      <section className="bg-white p-5 sm:p-7 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#16A34A]/40 bg-[#F8FAF8] flex-shrink-0 shadow-xs relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
            {user.isVerified && (
              <span className="absolute bottom-1 right-1 w-5 h-5 bg-[#16A34A] text-white rounded-full flex items-center justify-center text-xs shadow-xs">
                ✓
              </span>
            )}
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <h2 className="font-['Archivo_Narrow'] text-2xl sm:text-3xl font-black text-[#0F172A] leading-none tracking-tight truncate">
              {user.name}
            </h2>
            <div className="text-xs text-[#64748B] font-medium mt-1">
              {user.company || 'Compte Entreprise'} • {user.city}
            </div>
            <div className="mt-2.5 flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] border border-[#86EFAC]/40 text-[#16A34A] font-mono text-[11px] uppercase tracking-wider font-bold">
                <span
                  className="material-symbols-outlined text-[14px] text-[#16A34A]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                {user.role}
              </span>
              <span className="text-[11px] text-[#64748B] font-mono hidden sm:inline-block">
                {user.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions in Header */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            id="btn-account-add-equipment"
            onClick={onOpenAddEquipment}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">add_circle</span>
            <span>Mettre un engin en location</span>
          </button>

          <button
            id="btn-account-switch-auth"
            onClick={() => onOpenAuth('signin')}
            className="px-3.5 py-2.5 rounded-2xl bg-[#F8FAF8] hover:bg-white text-xs font-bold text-[#0F172A] border border-[#E2E8F0] hover:border-[#16A34A] transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
            title="Changer de compte ou se connecter"
          >
            <span className="material-symbols-outlined text-base text-[#64748B]">sync_alt</span>
            <span>Changer</span>
          </button>

          <button
            id="btn-account-logout-header"
            onClick={() => setShowLogoutConfirmModal(true)}
            className="px-3.5 py-2.5 rounded-2xl bg-red-50 hover:bg-red-100 text-xs font-bold text-red-600 border border-red-200 transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs group"
            title="Déconnexion"
          >
            <span className="material-symbols-outlined text-base text-red-500 group-hover:scale-110 transition-transform">logout</span>
            <span>Déconnexion</span>
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ROLE / PERSPECTIVE SWITCHER TABS (LOCATAIRE vs PROPRIÉTAIRE vs NOTIFS)    */}
      {/* ========================================================================= */}
      <div className="flex border-b border-[#E2E8F0] bg-white p-2 rounded-2xl shadow-2xs gap-2 overflow-x-auto hide-scrollbar">
        <button
          id="tab-account-renter"
          onClick={() => setActiveTab('renter')}
          className={`flex-1 min-w-[180px] py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'renter'
              ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">construction</span>
          <span>{t('account.myRentals', 'Mes Locations')} ({activeBookings.length})</span>
        </button>

        <button
          id="tab-account-owner"
          onClick={() => setActiveTab('owner')}
          className={`flex-1 min-w-[200px] py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'owner'
              ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">local_shipping</span>
          <span>{t('account.myMachines', 'Mes Engins en Location')} ({userListedEquipments.length})</span>
        </button>

        <button
          id="tab-account-notifications"
          onClick={() => setActiveTab('notifications')}
          className={`py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'notifications'
              ? 'bg-[#0F172A] text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">notifications</span>
          <span>{t('account.notifications', 'Notifications')}</span>
          {unreadCount > 0 && (
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
              activeTab === 'notifications' ? 'bg-[#22C55E] text-white' : 'bg-red-500 text-white'
            }`}>
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: MES ENGINS EN LOCATION (MODE PROPRIÉTAIRE / LOUEUR)                 */}
      {/* ========================================================================= */}
      {activeTab === 'owner' && (
        <div className="flex flex-col gap-6 animate-in fade-in">
          {/* Owner Fleet Stats Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">precision_manufacturing</span>
              </div>
              <div>
                <div className="text-2xl font-black font-['Archivo_Narrow'] text-[#0F172A]">
                  {userListedEquipments.length}
                </div>
                <div className="text-xs text-[#64748B] font-medium">Engin{userListedEquipments.length > 1 ? 's' : ''} dans votre parc</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">payments</span>
              </div>
              <div>
                <div className="text-2xl font-black font-['Archivo_Narrow'] text-[#16A34A]">
                  ${(user.totalEarningsUSD || 18200).toLocaleString()} USD
                </div>
                <div className="text-xs text-[#64748B] font-medium">Revenus locatifs bruts générés</div>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">event_available</span>
              </div>
              <div>
                <div className="text-2xl font-black font-['Archivo_Narrow'] text-[#0F172A]">
                  100%
                </div>
                <div className="text-xs text-[#64748B] font-medium">Taux d'approbation contrats</div>
              </div>
            </div>
          </div>

          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-['Archivo_Narrow'] text-2xl font-black text-[#0F172A] tracking-tight">
                Gestion de votre flotte mise en location
              </h3>
              <p className="text-xs text-[#64748B] font-medium">
                Gérez la disponibilité, le tarif journalier et les réservations de vos équipements en RDC
              </p>
            </div>

            <button
              onClick={onOpenAddEquipment}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center gap-2 self-start sm:self-auto"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              <span>Publier un nouvel engin</span>
            </button>
          </div>

          {/* Listed Equipment Cards */}
          {userListedEquipments.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl border border-[#E2E8F0] text-center flex flex-col items-center gap-4 shadow-2xs">
              <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">agriculture</span>
              </div>
              <div className="max-w-md">
                <h4 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] mb-1">
                  Vous n'avez pas encore d'engin mis en location
                </h4>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Rentabilisez vos excavatrices, camions bennes, tracteurs ou autocars en les publiant sur le réseau Mobilo RDC.
                </p>
              </div>
              <button
                onClick={onOpenAddEquipment}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">publish</span>
                <span>Mettre mon premier engin en location</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userListedEquipments.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-44 bg-[#F8FAF8]">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs ${
                          item.status === 'disponible'
                            ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]'
                            : item.status === 'reserve'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-red-100 text-red-800 border border-red-200'
                        }`}
                      >
                        ● {item.status === 'disponible' ? 'En ligne / Disponible' : item.status === 'reserve' ? 'En cours de location' : 'En révision'}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-xl">
                      {item.categoryLabel}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] leading-tight">
                          {item.title}
                        </h4>
                        <span className="text-sm font-black text-[#16A34A] font-mono">
                          ${item.dailyRate} /j
                        </span>
                      </div>
                      <div className="text-xs text-[#64748B] flex items-center gap-2 mt-1">
                        <span className="flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-[13px] text-[#16A34A]">location_on</span>
                          {item.city}
                        </span>
                        <span>•</span>
                        <span>{item.power}</span>
                        <span>•</span>
                        <span>{item.specs.engine}</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          if (onToggleEquipmentStatus) {
                            onToggleEquipmentStatus(item.id);
                            showToast(`Statut de l'engin ${item.title} mis à jour.`);
                          }
                        }}
                        className="py-2 px-3 rounded-xl bg-[#F8FAF8] hover:bg-[#DCFCE7] text-xs font-bold text-[#0F172A] hover:text-[#16A34A] border border-[#E2E8F0] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-sm">tune</span>
                        <span>Changer statut</span>
                      </button>

                      <button
                        onClick={() => {
                          if (onSelectEquipment) onSelectEquipment(item);
                        }}
                        className="py-2 px-3 rounded-xl bg-[#DCFCE7] hover:bg-[#BBF7D0] text-xs font-bold text-[#16A34A] border border-[#86EFAC]/40 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span>
                        <span>Voir l'annonce</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: MES LOCATIONS EN TANT QUE CLIENT (MODE LOCATAIRE)                  */}
      {/* ========================================================================= */}
      {activeTab === 'renter' && (
        <div className="flex flex-col gap-8 animate-in fade-in">
          {/* Mes Réservations Actives */}
          <section className="flex flex-col gap-3">
            <div className="flex justify-between items-center px-1">
              <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#16A34A]">key</span>
                Mes Réservations en cours
              </h3>
              <span className="text-xs text-[#64748B] font-bold">
                {activeBookings.length} active{activeBookings.length > 1 ? 's' : ''}
              </span>
            </div>

            {activeBookings.length === 0 ? (
              <div className="bg-white p-8 rounded-3xl border border-[#E2E8F0] text-center flex flex-col items-center gap-3 shadow-2xs">
                <span className="material-symbols-outlined text-4xl text-[#64748B]">event_busy</span>
                <p className="text-sm text-[#64748B]">Vous n'avez aucune réservation en cours actuellement.</p>
                <button
                  onClick={onNavigateToCatalog}
                  className="bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-2xl shadow-md shadow-[#16A34A]/25 cursor-pointer"
                >
                  Parcourir le catalogue
                </button>
              </div>
            ) : (
              activeBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white border border-[#E2E8F0] rounded-3xl overflow-hidden shadow-2xs flex flex-col relative group"
                >
                  {/* Status Badge Absolute Top Right */}
                  <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-3.5 py-1 rounded-full text-[#16A34A] font-mono text-xs font-bold flex items-center gap-2 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse"></span>
                    En cours
                  </div>

                  {/* Equipment Image Header */}
                  <div
                    className="h-44 w-full relative bg-[#F8FAF8] bg-cover bg-center"
                    style={{ backgroundImage: `url('${booking.equipmentImage}')` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
                  </div>

                  {/* Equipment Details & Progress */}
                  <div className="p-6 flex flex-col gap-4 relative z-10 -mt-10">
                    <div>
                      <h4 className="font-['Archivo_Narrow'] text-2xl md:text-3xl font-bold text-[#0F172A]">
                        {booking.equipmentTitle}
                      </h4>
                      <div className="flex gap-4 mt-2 border-t border-[#E2E8F0] pt-2 text-xs font-bold text-[#64748B]">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-[#16A34A]">weight</span>
                          {booking.weight}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-[#16A34A]">bolt</span>
                          {booking.power}
                        </span>
                        <span className="flex items-center gap-1 hidden sm:flex">
                          <span className="material-symbols-outlined text-[15px] text-[#16A34A]">location_on</span>
                          {booking.location}
                        </span>
                      </div>
                    </div>

                    {/* Status Tracker */}
                    <div className="flex flex-col gap-2.5 bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
                      <div className="flex justify-between items-end font-bold text-xs uppercase text-[#64748B]">
                        <span>DÉBUT: {booking.startDate}</span>
                        <span className="text-[#16A34A] font-bold bg-[#DCFCE7] px-3 py-0.5 rounded-full">
                          RETOUR: J-{booking.returnDaysLeft || 3}
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-[#E2E8F0]">
                        <div
                          className="h-full bg-gradient-to-r from-[#22C55E] to-[#15803D] transition-all duration-500 rounded-full"
                          style={{ width: `${booking.progressPercent || 75}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] text-[#64748B] font-medium">
                        <span>Durée totale : {booking.daysCount} jours</span>
                        <span>Total contrat : ${booking.totalAmount.toLocaleString()} HT</span>
                      </div>
                    </div>

                    {/* Focal Point Coordination Banner inside Booking Card */}
                    <div className="bg-[#0F172A] text-white p-3.5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-base">hub</span>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#86EFAC]">
                            Point Focal Mobilo Actif
                          </div>
                          <div className="text-xs font-bold text-white">
                            Guichet Unique : Suivi Porte-Char & Restitution Garantie
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const matchedEq = equipments.find((e) => e.id === booking.equipmentId);
                          if (onOpenFocalPoint) onOpenFocalPoint(booking, matchedEq);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer shrink-0 w-full sm:w-auto justify-center"
                      >
                        <span className="material-symbols-outlined text-base">support_agent</span>
                        <span>Échanger avec mon Représentant Mobilo</span>
                      </button>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        id="btn-report-issue"
                        onClick={() => onOpenReportIssue(booking)}
                        className="w-full py-3 bg-white border border-[#E2E8F0] text-[#0F172A] font-bold text-xs uppercase tracking-wider rounded-2xl hover:border-[#16A34A] hover:text-[#16A34A] hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-2xs"
                      >
                        <span className="material-symbols-outlined text-[18px]">build_circle</span>
                        Signaler un problème
                      </button>

                      <button
                        id="btn-download-active-invoice"
                        onClick={() => onDownloadInvoice(booking)}
                        className="w-full py-3 bg-[#F8FAF8] border border-[#E2E8F0] text-[#0F172A] font-bold text-xs uppercase tracking-wider rounded-2xl hover:bg-[#DCFCE7] hover:text-[#16A34A] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-2xs"
                      >
                        <span className="material-symbols-outlined text-[18px] text-[#16A34A]">description</span>
                        Contrat & Facture ({booking.invoiceNumber})
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>

          {/* Historique des Locations Passées */}
          <section className="flex flex-col gap-3">
            <h3 className="font-['Archivo_Narrow'] text-2xl font-bold text-[#0F172A] flex items-center gap-2 px-1">
              <span className="material-symbols-outlined text-[#16A34A]">history</span>
              Historique des locations clôturées
            </h3>

            <div className="border border-[#E2E8F0] rounded-3xl overflow-hidden flex flex-col bg-white divide-y divide-[#E2E8F0] shadow-2xs">
              {pastBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 sm:p-5 hover:bg-[#F8FAF8] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center border border-[#86EFAC]/40 shrink-0">
                      <span className="material-symbols-outlined">
                        {booking.equipmentCategory === 'Camions' ? 'local_shipping' : 'construction'}
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-['Archivo_Narrow'] text-base font-bold text-[#0F172A] truncate">
                        {booking.equipmentTitle}
                      </span>
                      <span className="text-xs text-[#64748B] font-medium">
                        {booking.startDate} - {booking.endDate}
                      </span>
                      <span className="text-[11px] text-[#64748B] hidden sm:inline-block">
                        {booking.location} • Total: ${booking.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onDownloadInvoice(booking)}
                    className="text-[#16A34A] hover:text-[#15803D] transition-colors flex flex-col items-center gap-1 group cursor-pointer p-2 rounded-2xl hover:bg-white"
                  >
                    <span className="material-symbols-outlined text-[20px] group-hover:-translate-y-0.5 transition-transform">
                      download
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider">
                      Facture
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: NOTIFICATIONS & ALERTES DE STATUTS                                 */}
      {/* ========================================================================= */}
      {activeTab === 'notifications' && (
        <section id="notifications-section" className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col gap-5 animate-in fade-in">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center border border-[#86EFAC]/40 shadow-xs">
                  <span className="material-symbols-outlined text-2xl">notifications_active</span>
                </div>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-[10px] font-black flex items-center justify-center border-2 border-white shadow-xs">
                    {unreadCount}
                  </span>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-['Archivo_Narrow'] text-2xl font-black text-[#0F172A] tracking-tight">
                    Notifications & Alertes
                  </h3>
                  {unreadCount > 0 ? (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full border border-amber-200">
                      {unreadCount} non lue{unreadCount > 1 ? 's' : ''}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold bg-[#DCFCE7] text-[#16A34A] px-2.5 py-0.5 rounded-full border border-[#86EFAC]/40">
                      À jour
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#64748B] font-medium mt-0.5">
                  Suivi en temps réel des étapes de vos contrats (Acceptée, En cours, Terminée)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
              {unreadCount > 0 && (
                <button
                  id="btn-mark-all-read"
                  onClick={handleMarkAllAsRead}
                  className="px-3.5 py-2 rounded-xl bg-[#F8FAF8] hover:bg-[#DCFCE7] text-xs font-bold text-[#0F172A] hover:text-[#16A34A] border border-[#E2E8F0] hover:border-[#86EFAC] transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <span className="material-symbols-outlined text-[16px] text-[#16A34A]">done_all</span>
                  Tout marquer comme lu
                </button>
              )}

              <button
                id="btn-simulate-notif"
                onClick={handleSimulateNewNotification}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white text-xs font-bold shadow-sm shadow-[#16A34A]/25 hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">add_alert</span>
                Simuler alerte
              </button>
            </div>
          </div>

          {/* Filter Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === 'all'
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Toutes ({notifications.length})
            </button>

            <button
              onClick={() => setSelectedFilter('unread')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === 'unread'
                  ? 'bg-[#DCFCE7] border border-[#86EFAC] text-[#16A34A] shadow-xs'
                  : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Non lues ({unreadCount})
            </button>

            <button
              onClick={() => setSelectedFilter('acceptee')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === 'acceptee'
                  ? 'bg-[#DCFCE7] border border-[#86EFAC] text-[#16A34A] shadow-xs'
                  : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              Acceptées ({notifications.filter((n) => n.statusType === 'acceptee').length})
            </button>

            <button
              onClick={() => setSelectedFilter('en_cours')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === 'en_cours'
                  ? 'bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] shadow-xs'
                  : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">engineering</span>
              En cours ({notifications.filter((n) => n.statusType === 'en_cours').length})
            </button>

            <button
              onClick={() => setSelectedFilter('terminee')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                selectedFilter === 'terminee'
                  ? 'bg-[#F1F5F9] border border-[#CBD5E1] text-[#475569] shadow-xs'
                  : 'bg-[#F8FAF8] border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">task_alt</span>
              Terminées ({notifications.filter((n) => n.statusType === 'terminee').length})
            </button>
          </div>

          {/* Notifications List */}
          <div className="flex flex-col gap-3">
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center bg-[#F8FAF8] rounded-2xl border border-[#E2E8F0] flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-3xl text-[#64748B]">notifications_off</span>
                <p className="text-xs text-[#64748B] font-medium">
                  Aucune notification pour ce filtre.
                </p>
              </div>
            ) : (
              filteredNotifications.map((notif) => {
                const matchedBooking = bookings.find((b) => b.id === notif.bookingId) || bookings[0];

                return (
                  <div
                    key={notif.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col gap-3 relative ${
                      notif.read
                        ? 'bg-white border-[#E2E8F0] opacity-80 hover:opacity-100'
                        : 'bg-[#F8FAF8] border-[#86EFAC]/60 shadow-xs ring-1 ring-[#16A34A]/20'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        {!notif.read && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] shrink-0" title="Non lu" />
                        )}
                        <span className="font-['Archivo_Narrow'] text-base sm:text-lg font-bold text-[#0F172A]">
                          {notif.equipmentTitle}
                        </span>
                        {getStatusBadge(notif.statusType)}
                        <span className="text-[11px] text-[#64748B] font-mono">
                          Réf : {notif.bookingId}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] text-[#64748B] font-mono whitespace-nowrap">
                          {notif.timestamp}
                        </span>
                        <button
                          onClick={() => handleToggleRead(notif.id)}
                          className="p-1 text-[#64748B] hover:text-[#16A34A] transition-colors cursor-pointer"
                          title={notif.read ? 'Marquer comme non lu' : 'Marquer comme lu'}
                        >
                          <span className="material-symbols-outlined text-base">
                            {notif.read ? 'mark_chat_unread' : 'mark_chat_read'}
                          </span>
                        </button>
                        <button
                          onClick={() => handleDeleteNotification(notif.id)}
                          className="p-1 text-[#64748B] hover:text-red-500 transition-colors cursor-pointer"
                          title="Supprimer"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-xs text-[#0F172A] mb-1">{notif.title}</h4>
                      <p className="text-xs text-[#64748B] leading-relaxed font-medium">
                        {notif.message}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                      <div className="flex items-center gap-2 text-[#64748B]">
                        {notif.location && (
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[13px] text-[#16A34A]">location_on</span>
                            {notif.location}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {matchedBooking && (
                          <button
                            onClick={() => onDownloadInvoice(matchedBooking)}
                            className="px-3 py-1 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] font-bold text-[11px] hover:border-[#16A34A] hover:text-[#16A34A] transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                          >
                            <span className="material-symbols-outlined text-[14px] text-[#16A34A]">description</span>
                            Voir contrat
                          </button>
                        )}

                        {notif.statusType === 'en_cours' && matchedBooking && (
                          <button
                            onClick={() => onOpenReportIssue(matchedBooking)}
                            className="px-3 py-1 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] font-bold text-[11px] hover:border-amber-500 hover:text-amber-600 transition-all cursor-pointer flex items-center gap-1 shadow-2xs"
                          >
                            <span className="material-symbols-outlined text-[14px] text-amber-500">build_circle</span>
                            Signaler problème
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SETTINGS & SHORTCUTS                                                      */}
      {/* ========================================================================= */}
      <section className="flex flex-col gap-3">
        {/* Language Selection Setting Card */}
        <div className="p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-2xl shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 text-[#0F172A]">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">translate</span>
              </div>
              <div>
                <div className="text-sm font-bold text-[#0F172A]">Langue de l'application / Language / 语言</div>
                <div className="text-xs text-[#64748B] font-medium">Français • English • 中文 (Chinois)</div>
              </div>
            </div>

            <div className="sm:shrink-0">
              <LanguageSelector variant="tabs" />
            </div>
          </div>
        </div>

        <button
          onClick={onOpenPersonalDetails}
          className="flex items-center justify-between p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-2xl hover:border-[#16A34A] hover:shadow-xs transition-all cursor-pointer group text-left w-full shadow-2xs"
        >
          <div className="flex items-center gap-3.5 text-[#0F172A]">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">badge</span>
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">Informations Personnelles & Entreprise</div>
              <div className="text-xs text-[#64748B] font-medium">{user.company} • {user.phone}</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#64748B] group-hover:text-[#16A34A] transition-colors">
            chevron_right
          </span>
        </button>

        <button
          onClick={onOpenPaymentMethods}
          className="flex items-center justify-between p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-2xl hover:border-[#16A34A] hover:shadow-xs transition-all cursor-pointer group text-left w-full shadow-2xs"
        >
          <div className="flex items-center gap-3.5 text-[#0F172A]">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">credit_card</span>
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">Moyens de Paiement & Mobile Money RDC</div>
              <div className="text-xs text-[#64748B] font-medium">M-Pesa, Airtel Money, Orange Money, Rawbank</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#64748B] group-hover:text-[#16A34A] transition-colors">
            chevron_right
          </span>
        </button>

        <button
          id="btn-settings-support"
          onClick={onOpenSupport}
          className="flex items-center justify-between p-4 sm:p-5 bg-white border border-[#E2E8F0] rounded-2xl hover:border-[#16A34A] hover:shadow-xs transition-all cursor-pointer group text-left w-full shadow-2xs"
        >
          <div className="flex items-center gap-3.5 text-[#0F172A]">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">support_agent</span>
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">Support Technique & Urgence Chantier</div>
              <div className="text-xs text-[#64748B] font-medium">Assistance disponible 24h/24 et 7j/7 en RDC</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#64748B] group-hover:text-[#16A34A] transition-colors">
            chevron_right
          </span>
        </button>

        {/* Déconnexion Action Card */}
        <button
          id="btn-settings-logout"
          onClick={() => setShowLogoutConfirmModal(true)}
          className="flex items-center justify-between p-4 sm:p-5 bg-red-50/40 border border-red-200/80 rounded-2xl hover:bg-red-50 hover:border-red-300 hover:shadow-xs transition-all cursor-pointer group text-left w-full shadow-2xs mt-2"
        >
          <div className="flex items-center gap-3.5 text-red-600">
            <div className="w-10 h-10 rounded-xl bg-red-100/80 text-red-600 flex items-center justify-center shrink-0 border border-red-200/60">
              <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">logout</span>
            </div>
            <div>
              <div className="text-sm font-bold text-red-600">Déconnexion de session</div>
              <div className="text-xs text-red-500/80 font-medium">Fermer votre compte Mobilo RDC sur cet appareil</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-red-400 group-hover:text-red-600 transition-colors">
            chevron_right
          </span>
        </button>
      </section>

      {/* Logout Confirmation Dialog Modal */}
      {showLogoutConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] flex flex-col items-center text-center animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mb-4 border border-red-200">
              <span className="material-symbols-outlined text-3xl">logout</span>
            </div>

            <h3 className="font-['Archivo_Narrow'] text-2xl font-black text-[#0F172A]">
              Confirmer la déconnexion ?
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] mt-2 font-medium leading-relaxed">
              Êtes-vous sûr de vouloir vous déconnecter du compte de <span className="font-bold text-[#0F172A]">{user.name}</span> ? Vous pourrez vous reconnecter à tout moment.
            </p>

            <div className="flex items-center gap-3 w-full mt-6">
              <button
                id="btn-cancel-logout"
                onClick={() => setShowLogoutConfirmModal(false)}
                className="flex-1 py-3 px-4 rounded-2xl bg-[#F8FAF8] hover:bg-[#F1F5F9] text-[#0F172A] text-xs font-bold border border-[#E2E8F0] transition-all cursor-pointer"
              >
                Annuler
              </button>

              <button
                id="btn-confirm-logout"
                onClick={handleConfirmLogout}
                className="flex-1 py-3 px-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md shadow-red-600/25 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span>Se déconnecter</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
