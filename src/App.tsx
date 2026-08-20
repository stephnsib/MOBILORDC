import React, { useState, useEffect } from 'react';
import { Equipment, Booking, UserProfile, EquipmentCategory, EquipmentStatus } from './types';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar, ScreenType } from './components/BottomNavBar';
import { SideNav } from './components/SideNav';
import { HomeScreen } from './components/HomeScreen';
import { CatalogScreen } from './components/CatalogScreen';
import { EquipmentDetailScreen } from './components/EquipmentDetailScreen';
import { AccountScreen } from './components/AccountScreen';
import { BookingModal } from './components/BookingModal';
import { InvoiceModal } from './components/InvoiceModal';
import { ReportIssueModal } from './components/ReportIssueModal';
import { ChatModal } from './components/ChatModal';
import { PersonalDetailsModal } from './components/PersonalDetailsModal';
import { PaymentMethodsModal } from './components/PaymentMethodsModal';
import { DrawerMenu } from './components/DrawerMenu';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';
import { AddEquipmentModal } from './components/AddEquipmentModal';
import { ChatFloatingButton } from './components/ChatFloatingButton';
import { MobiloFocalPointHub } from './components/MobiloFocalPointHub';
import {
  loadCachedEquipments,
  saveCachedEquipments,
  loadRecentlyViewed,
  saveRecentlyViewedEquipment,
  clearRecentlyViewedHistory,
  loadCachedBookings,
  saveCachedBookings,
  loadCachedUserProfile,
  saveCachedUserProfile,
  clearCachedUserProfile,
  RecentlyViewedItem,
} from './utils/storage';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  const [previousScreen, setPreviousScreen] = useState<ScreenType>('home');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  // Persistent localStorage states
  const [equipments, setEquipments] = useState<Equipment[]>(() => loadCachedEquipments());
  const [bookings, setBookings] = useState<Booking[]>(() => loadCachedBookings());
  const [user, setUser] = useState<UserProfile | null>(() => loadCachedUserProfile());
  const [recentlyViewed, setRecentlyViewed] = useState<RecentlyViewedItem[]>(() => loadRecentlyViewed());
  const [logoutToastMessage, setLogoutToastMessage] = useState<string | null>(null);

  // Offline / Online network detection
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [showNetworkToast, setShowNetworkToast] = useState<boolean>(false);
  const [networkToastMsg, setNetworkToastMsg] = useState<string>('');

  // Filter pass-through state for catalog
  const [catalogCategory, setCatalogCategory] = useState<EquipmentCategory>('all');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [catalogCity, setCatalogCity] = useState<string>('');

  // Modals state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingModalEquipment, setBookingModalEquipment] = useState<Equipment | null>(null);
  const [bookingModalParams, setBookingModalParams] = useState<{
    startDate?: string;
    endDate?: string;
    days?: number;
    total?: number;
  }>({});
  const [selectedInvoiceBooking, setSelectedInvoiceBooking] = useState<Booking | null>(null);
  const [selectedReportIssueBooking, setSelectedReportIssueBooking] = useState<Booking | null>(null);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [chatEquipment, setChatEquipment] = useState<Equipment | null>(null);
  const [isPersonalDetailsOpen, setIsPersonalDetailsOpen] = useState(false);
  const [isPaymentMethodsOpen, setIsPaymentMethodsOpen] = useState(false);

  // Focal Point Tripartite Hub state
  const [isFocalPointOpen, setIsFocalPointOpen] = useState(false);
  const [focalPointEquipment, setFocalPointEquipment] = useState<Equipment | null>(null);
  const [focalPointBooking, setFocalPointBooking] = useState<Booking | null>(null);

  // Auth & Add Equipment modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [isAddEquipmentModalOpen, setIsAddEquipmentModalOpen] = useState(false);

  // Save changes to localStorage
  useEffect(() => {
    saveCachedEquipments(equipments);
  }, [equipments]);

  useEffect(() => {
    saveCachedBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    saveCachedUserProfile(user);
  }, [user]);

  // Online / Offline listener
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setNetworkToastMsg('Connexion rétablie • Données en ligne synchronisées');
      setShowNetworkToast(true);
      setTimeout(() => setShowNetworkToast(false), 4000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setNetworkToastMsg('Mode Hors-ligne (RDC) • Consultation locale activée');
      setShowNetworkToast(true);
      setTimeout(() => setShowNetworkToast(false), 5000);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Global custom events listener
  useEffect(() => {
    const handleNavigateEvent = (e: any) => {
      if (e.detail) {
        navigateTo(e.detail);
      }
    };

    const handleOpenChatEvent = () => {
      setIsChatModalOpen(true);
    };

    const handleOpenAuthEvent = (e: any) => {
      setAuthModalMode(e.detail?.mode || 'signin');
      setIsAuthModalOpen(true);
    };

    const handleOpenAddEquipmentEvent = () => {
      setIsAddEquipmentModalOpen(true);
    };

    const handleOpenFocalPointEvent = (e: any) => {
      handleOpenFocalPoint(e.detail?.booking, e.detail?.equipment);
    };

    const handleOpenLogoutEvent = () => {
      handleLogout();
    };

    window.addEventListener('navigate-to', handleNavigateEvent);
    window.addEventListener('open-chat', handleOpenChatEvent);
    window.addEventListener('open-auth', handleOpenAuthEvent);
    window.addEventListener('open-add-equipment', handleOpenAddEquipmentEvent);
    window.addEventListener('open-focal-point', handleOpenFocalPointEvent);
    window.addEventListener('open-logout', handleOpenLogoutEvent);

    return () => {
      window.removeEventListener('navigate-to', handleNavigateEvent);
      window.removeEventListener('open-chat', handleOpenChatEvent);
      window.removeEventListener('open-auth', handleOpenAuthEvent);
      window.removeEventListener('open-add-equipment', handleOpenAddEquipmentEvent);
      window.removeEventListener('open-focal-point', handleOpenFocalPointEvent);
      window.removeEventListener('open-logout', handleOpenLogoutEvent);
    };
  }, []);

  const handleLogout = () => {
    clearCachedUserProfile();
    setUser(null);
    setLogoutToastMessage('Session fermée • Vous avez été déconnecté avec succès');
    setTimeout(() => setLogoutToastMessage(null), 4000);
  };

  const handleOpenFocalPoint = (booking?: Booking | null, equipment?: Equipment | null) => {
    setFocalPointBooking(booking || null);
    setFocalPointEquipment(equipment || null);
    setIsFocalPointOpen(true);
  };

  const navigateTo = (screen: ScreenType) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectEquipment = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
    // Persist to recently viewed in localStorage
    const updated = saveRecentlyViewedEquipment(equipment);
    setRecentlyViewed(updated);

    setPreviousScreen(currentScreen);
    setCurrentScreen('detail' as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearRecentlyViewed = () => {
    clearRecentlyViewedHistory();
    setRecentlyViewed([]);
  };

  const handleNavigateToCatalogWithFilters = (
    category: EquipmentCategory = 'all',
    search: string = '',
    city: string = ''
  ) => {
    setCatalogCategory(category);
    setCatalogSearch(search);
    setCatalogCity(city);
    navigateTo('catalog');
  };

  const handleOpenBookingModal = (
    equipment: Equipment,
    startDate?: string,
    endDate?: string,
    days?: number,
    total?: number
  ) => {
    setBookingModalEquipment(equipment);
    setBookingModalParams({ startDate, endDate, days, total });
    setIsBookingModalOpen(true);
  };

  const handleConfirmNewBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setIsBookingModalOpen(false);
    // Mark equipment as reserved in state
    setEquipments((prev) =>
      prev.map((eq) => (eq.id === newBooking.equipmentId ? { ...eq, status: 'disponible' } : eq))
    );
    // Navigate to bookings page
    navigateTo('bookings');
  };

  const handleOpenChatWithEquipment = (equipment?: Equipment | null) => {
    setChatEquipment(equipment || null);
    setIsChatModalOpen(true);
  };

  const handleOpenAuthModal = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLoginSuccess = (newUser: UserProfile) => {
    setUser(newUser);
    setIsAuthModalOpen(false);
  };

  const handleOpenAddEquipmentModal = () => {
    setIsAddEquipmentModalOpen(true);
  };

  const handleAddEquipmentSuccess = (newEquipment: Equipment) => {
    // Add to main catalogue
    setEquipments((prev) => [newEquipment, ...prev]);
    // Associate with user profile
    setUser((prev) => ({
      ...prev,
      listedEquipmentIds: [newEquipment.id, ...(prev.listedEquipmentIds || [])],
      activeRole: 'provider',
      accountType: prev.accountType === 'client' ? 'both' : prev.accountType,
    }));
    setIsAddEquipmentModalOpen(false);
    // Go to account screen to show the newly listed item in owner tab
    navigateTo('account');
  };

  const handleToggleEquipmentStatus = (equipmentId: string) => {
    setEquipments((prev) =>
      prev.map((eq) => {
        if (eq.id === equipmentId) {
          const nextStatus: EquipmentStatus =
            eq.status === 'disponible'
              ? 'reserve'
              : eq.status === 'reserve'
              ? 'en_maintenance'
              : 'disponible';
          return { ...eq, status: nextStatus };
        }
        return eq;
      })
    );
  };

  const handleDeleteListedEquipment = (equipmentId: string) => {
    setEquipments((prev) => prev.filter((eq) => eq.id !== equipmentId));
    setUser((prev) => ({
      ...prev,
      listedEquipmentIds: prev.listedEquipmentIds?.filter((id) => id !== equipmentId) || [],
    }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#0F172A] flex flex-col selection:bg-[#16A34A] selection:text-white">
      {/* Network Status Floating Toast */}
      {showNetworkToast && (
        <div
          className={`fixed top-18 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border transition-all animate-fade-in ${
            isOnline
              ? 'bg-[#0F172A] text-white border-white/20'
              : 'bg-amber-900/90 text-amber-100 border-amber-500/40 backdrop-blur-md'
          }`}
        >
          <span className="material-symbols-outlined text-base">
            {isOnline ? 'wifi' : 'wifi_off'}
          </span>
          <span>{networkToastMsg}</span>
        </div>
      )}

      {/* Logout Notification Toast */}
      {logoutToastMessage && (
        <div
          id="toast-logout-notification"
          className="fixed top-18 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2.5 bg-[#0F172A] text-white border border-red-500/30 animate-fade-in"
        >
          <div className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-sm">logout</span>
          </div>
          <span>{logoutToastMessage}</span>
        </div>
      )}

      {/* Offline Alert Sticky Banner if disconnected */}
      {!isOnline && (
        <div className="bg-amber-600 text-white text-xs font-bold py-1.5 px-4 text-center sticky top-0 z-50 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm">cloud_off</span>
          <span>Vous êtes hors-ligne. Le catalogue et vos engins récemment consultés restent accessibles via le cache local.</span>
        </div>
      )}

      {/* Top Header (App Bar) */}
      {(currentScreen as any) !== 'detail' && (
        <TopAppBar
          onToggleMenu={() => setIsDrawerOpen(true)}
          onOpenSearch={() => setIsSearchModalOpen(true)}
          activeScreen={currentScreen}
          selectedCity={catalogCity}
          onSelectCity={(city) => setCatalogCity(city)}
          user={user}
          onOpenAuth={handleOpenAuthModal}
          onOpenAddEquipment={handleOpenAddEquipmentModal}
          onLogout={handleLogout}
        />
      )}

      {/* Main Layout Body */}
      <div className={`flex-1 flex w-full ${(currentScreen as any) !== 'detail' ? 'pt-16' : ''}`}>
        {/* Desktop Sidebar Navigation (Hidden on Detail screen) */}
        {(currentScreen as any) !== 'detail' && (
          <SideNav
            currentScreen={currentScreen}
            onNavigate={(screen) => navigateTo(screen)}
            onOpenSupport={() => handleOpenChatWithEquipment(null)}
            onOpenFocalPoint={() => handleOpenFocalPoint(null, selectedEquipment)}
            onOpenAddEquipment={handleOpenAddEquipmentModal}
            user={user}
            onLogout={handleLogout}
            onOpenAuth={handleOpenAuthModal}
          />
        )}

        {/* Dynamic Screen Content */}
        <main
          className={`flex-1 w-full min-h-[calc(100vh-64px)] pb-24 md:pb-8 ${
            (currentScreen as any) !== 'detail' ? 'md:pl-64' : 'pl-0'
          }`}
        >
          {/* HOME SCREEN */}
          {currentScreen === 'home' && (
            <HomeScreen
              equipments={equipments}
              onSelectEquipment={handleSelectEquipment}
              onNavigateToCatalog={handleNavigateToCatalogWithFilters}
              onBookNow={(eq) => handleOpenBookingModal(eq)}
              onOpenChat={(eq) => handleOpenChatWithEquipment(eq)}
              onOpenFocalPoint={(eq) => handleOpenFocalPoint(null, eq || selectedEquipment)}
              onOpenAddEquipment={handleOpenAddEquipmentModal}
              onOpenAuth={handleOpenAuthModal}
              recentlyViewed={recentlyViewed}
              onClearRecentlyViewed={handleClearRecentlyViewed}
            />
          )}

          {/* CATALOG SCREEN */}
          {currentScreen === 'catalog' && (
            <CatalogScreen
              key={`${catalogCategory}-${catalogCity}-${catalogSearch}`}
              equipments={equipments}
              onSelectEquipment={handleSelectEquipment}
              initialCategory={catalogCategory}
              initialSearch={catalogSearch}
              initialCity={catalogCity}
              onBookNow={(eq) => handleOpenBookingModal(eq)}
              recentlyViewed={recentlyViewed}
              onClearRecentlyViewed={handleClearRecentlyViewed}
            />
          )}

          {/* EQUIPMENT DETAIL SCREEN */}
          {currentScreen === 'detail' && selectedEquipment && (
            <EquipmentDetailScreen
              equipment={selectedEquipment}
              onBack={() => navigateTo(previousScreen === 'detail' ? 'catalog' : previousScreen)}
              onBook={(eq, start, end, days, total) => handleOpenBookingModal(eq, start, end, days, total)}
              onOpenChat={(eq) => handleOpenChatWithEquipment(eq)}
              onOpenFocalPoint={(eq) => handleOpenFocalPoint(null, eq)}
            />
          )}

          {/* BOOKINGS SCREEN (Mes Réservations) & ACCOUNT SCREEN */}
          {(currentScreen === 'bookings' || currentScreen === 'account') && (
            <AccountScreen
              user={user}
              bookings={bookings}
              equipments={equipments}
              onOpenReportIssue={(booking) => setSelectedReportIssueBooking(booking)}
              onDownloadInvoice={(booking) => setSelectedInvoiceBooking(booking)}
              onOpenPaymentMethods={() => setIsPaymentMethodsOpen(true)}
              onOpenPersonalDetails={() => setIsPersonalDetailsOpen(true)}
              onOpenSupport={() => handleOpenChatWithEquipment(null)}
              onOpenFocalPoint={(booking, eq) => handleOpenFocalPoint(booking, eq)}
              onNavigateToCatalog={() => navigateTo('catalog')}
              onOpenAddEquipment={handleOpenAddEquipmentModal}
              onOpenAuth={handleOpenAuthModal}
              onToggleEquipmentStatus={handleToggleEquipmentStatus}
              onDeleteListedEquipment={handleDeleteListedEquipment}
              onSelectEquipment={handleSelectEquipment}
              onLogout={handleLogout}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNavBar
        currentScreen={currentScreen}
        onNavigate={(screen) => navigateTo(screen)}
      />

      {/* --- ALL INTERACTIVE MODALS --- */}

      {/* Drawer Menu */}
      <DrawerMenu
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentScreen={currentScreen}
        onNavigate={(screen) => navigateTo(screen)}
        user={user}
        onOpenSupport={() => handleOpenChatWithEquipment(null)}
        onOpenFocalPoint={() => handleOpenFocalPoint(null, selectedEquipment)}
        onOpenPaymentMethods={() => setIsPaymentMethodsOpen(true)}
        onOpenPersonalDetails={() => setIsPersonalDetailsOpen(true)}
        onOpenAuth={handleOpenAuthModal}
        onOpenAddEquipment={handleOpenAddEquipmentModal}
        onLogout={handleLogout}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        equipments={equipments}
        onSelectEquipment={handleSelectEquipment}
        onNavigateToCatalog={handleNavigateToCatalogWithFilters}
      />

      {/* Auth Modal (Se connecter & Créer son compte) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLoginSuccess}
      />

      {/* Add Equipment Modal (Mettre son produit / engin en location) */}
      <AddEquipmentModal
        isOpen={isAddEquipmentModalOpen}
        onClose={() => setIsAddEquipmentModalOpen(false)}
        onAddEquipment={handleAddEquipmentSuccess}
        user={user}
        userCity={user?.city || 'Kinshasa'}
        userName={user?.name || ''}
        userCompany={user?.company || ''}
      />

      {/* Booking Modal */}
      {isBookingModalOpen && bookingModalEquipment && (
        <BookingModal
          equipment={bookingModalEquipment}
          initialStartDate={bookingModalParams.startDate}
          initialEndDate={bookingModalParams.endDate}
          initialDays={bookingModalParams.days}
          initialTotal={bookingModalParams.total}
          onClose={() => setIsBookingModalOpen(false)}
          onConfirmBooking={handleConfirmNewBooking}
        />
      )}

      {/* Official Invoice Modal */}
      {selectedInvoiceBooking && (
        <InvoiceModal
          booking={selectedInvoiceBooking}
          onClose={() => setSelectedInvoiceBooking(null)}
        />
      )}

      {/* Report Technical Issue Modal */}
      {selectedReportIssueBooking && (
        <ReportIssueModal
          booking={selectedReportIssueBooking}
          onClose={() => setSelectedReportIssueBooking(null)}
        />
      )}

      {/* Live Provider & Technical Chat Modal (MobiloBot IA) */}
      {isChatModalOpen && (
        <ChatModal
          equipment={chatEquipment}
          onClose={() => setIsChatModalOpen(false)}
          onSelectEquipment={handleSelectEquipment}
          onNavigateToCatalog={() => navigateTo('catalog')}
        />
      )}

      {/* Floating Chatbot Assistant Trigger Button */}
      <ChatFloatingButton
        isOpen={isChatModalOpen}
        onClick={() => handleOpenChatWithEquipment(selectedEquipment)}
      />

      {/* Personal Details Modal */}
      {isPersonalDetailsOpen && (
        <PersonalDetailsModal
          user={user}
          onClose={() => setIsPersonalDetailsOpen(false)}
          onSave={(updated) => setUser(user ? { ...user, ...updated } : null)}
          onLogout={handleLogout}
        />
      )}

      {/* Payment Methods Modal */}
      {isPaymentMethodsOpen && (
        <PaymentMethodsModal
          onClose={() => setIsPaymentMethodsOpen(false)}
        />
      )}

      {/* Point Focal Mobilo : Hub Tripartite (Client - Mobilo - Propriétaire) & Suivi Logistique */}
      {isFocalPointOpen && (
        <MobiloFocalPointHub
          user={user}
          booking={focalPointBooking}
          equipment={focalPointEquipment}
          onClose={() => setIsFocalPointOpen(false)}
          onNavigateToCatalog={() => {
            setIsFocalPointOpen(false);
            navigateTo('catalog');
          }}
        />
      )}
    </div>
  );
}
