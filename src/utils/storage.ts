import { Equipment, Booking, UserProfile } from '../types';
import { EQUIPMENTS_DATA, INITIAL_BOOKINGS, INITIAL_USER } from '../data/equipments';

const STORAGE_KEYS = {
  EQUIPMENT_CATALOG: 'mobilo_rdc_equipments_v2',
  RECENTLY_VIEWED: 'mobilo_rdc_recently_viewed_v2',
  BOOKINGS: 'mobilo_rdc_bookings_v2',
  USER_PROFILE: 'mobilo_rdc_user_profile_v2',
  FAVORITES: 'mobilo_rdc_favorites_v2',
  LAST_SYNC: 'mobilo_rdc_last_sync_timestamp',
};

export interface RecentlyViewedItem {
  equipment: Equipment;
  viewedAt: number; // timestamp
}

// 1. Full Catalogue Caching
export function loadCachedEquipments(): Equipment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EQUIPMENT_CATALOG);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Erreur lecture localStorage équipements:', err);
  }
  // Default initial data if not found or corrupted
  return EQUIPMENTS_DATA;
}

export function saveCachedEquipments(equipments: Equipment[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.EQUIPMENT_CATALOG, JSON.stringify(equipments));
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
  } catch (err) {
    console.warn('Erreur sauvegarde localStorage équipements:', err);
  }
}

// 2. Recently Viewed Equipment Items (Offline browsing history)
export function loadRecentlyViewed(): RecentlyViewedItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Erreur lecture localStorage récemment consultés:', err);
  }
  return [];
}

export function saveRecentlyViewedEquipment(equipment: Equipment): RecentlyViewedItem[] {
  try {
    const existing = loadRecentlyViewed();
    // Filter out if already present, and push to front
    const filtered = existing.filter((item) => item.equipment.id !== equipment.id);
    const updated: RecentlyViewedItem[] = [
      { equipment, viewedAt: Date.now() },
      ...filtered,
    ].slice(0, 12); // Keep up to 12 most recent offline-accessible items

    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.warn('Erreur ajout récemment consulté:', err);
    return [];
  }
}

export function clearRecentlyViewedHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
  } catch (err) {
    console.warn('Erreur nettoyage historique:', err);
  }
}

// 3. User Bookings Persistence
export function loadCachedBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Erreur lecture localStorage réservations:', err);
  }
  return INITIAL_BOOKINGS;
}

export function saveCachedBookings(bookings: Booking[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  } catch (err) {
    console.warn('Erreur sauvegarde réservations:', err);
  }
}

// 4. User Profile Persistence
export function loadCachedUserProfile(): UserProfile | null {
  try {
    const isLoggedOut = localStorage.getItem('mobilo_rdc_is_logged_out');
    if (isLoggedOut === 'true') {
      return null;
    }
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return { ...INITIAL_USER, ...parsed };
      }
    }
  } catch (err) {
    console.warn('Erreur lecture profil utilisateur:', err);
  }
  return INITIAL_USER;
}

export function saveCachedUserProfile(profile: UserProfile | null): void {
  try {
    if (!profile) {
      localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
      localStorage.setItem('mobilo_rdc_is_logged_out', 'true');
    } else {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
      localStorage.removeItem('mobilo_rdc_is_logged_out');
    }
  } catch (err) {
    console.warn('Erreur sauvegarde profil utilisateur:', err);
  }
}

export function clearCachedUserProfile(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    localStorage.setItem('mobilo_rdc_is_logged_out', 'true');
  } catch (err) {
    console.warn('Erreur déconnexion profil utilisateur:', err);
  }
}

// 5. Last Sync Timestamp
export function getLastSyncTime(): string {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LAST_SYNC);
    if (raw) {
      const date = new Date(raw);
      return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
  } catch (e) {
    // Ignore
  }
  return 'À l\'instant';
}
