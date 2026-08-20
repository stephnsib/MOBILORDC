export type Language = 'fr' | 'en' | 'zh';

export type EquipmentCategory = 'all' | 'camions' | 'tracteurs' | 'bus' | 'engins_btp';

export type EquipmentStatus = 'disponible' | 'en_maintenance' | 'reserve';

export interface EquipmentSpec {
  label: string;
  value: string;
  icon?: string;
}

export interface Review {
  id: string;
  authorName: string;
  companyName: string;
  rating: number; // 1 to 5
  date: string;
  comment: string;
  projectType: string;
  location: string;
  verified: boolean;
  avatar?: string;
  helpfulCount?: number;
}

export interface Equipment {
  id: string;
  title: string;
  model: string;
  category: EquipmentCategory;
  categoryLabel: string;
  typeLabel: string;
  power: string;
  weight: string;
  capacity?: string;
  transmission?: string;
  maxDepth?: string;
  fuel?: string;
  engine?: string;
  dailyRate: number;
  status: EquipmentStatus;
  location: string;
  city: string;
  rating: number;
  reviewCount: number;
  description: string;
  images: string[];
  year?: number;
  isNew?: boolean;
  createdAt?: string;
  reviews?: Review[];
  specs: {
    engine: string;
    weight: string;
    fuel: string;
    maxDepthOrCapacity: string;
    maxDepthOrCapacityLabel: string;
  };
  provider: {
    name: string;
    verified: boolean;
    city: string;
    province: string;
    avatar: string;
    phone: string;
    responseRate: string;
  };
}

export interface Booking {
  id: string;
  equipmentId: string;
  equipmentTitle: string;
  equipmentCategory: string;
  equipmentImage: string;
  weight: string;
  power: string;
  startDate: string;
  endDate: string;
  daysCount: number;
  dailyRate: number;
  logisticFee: number;
  totalAmount: number;
  status: 'en_cours' | 'confirme' | 'termine' | 'annule';
  returnDaysLeft?: number;
  progressPercent?: number;
  invoiceNumber: string;
  location: string;
  withOperator: boolean;
  paymentMethod: string;
  createdAt: string;
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  avatar: string;
  isVerified: boolean;
  role: string;
  accountType?: 'client' | 'provider' | 'both';
  activeRole?: 'client' | 'provider';
  balanceUSD: number;
  totalEarningsUSD?: number;
  listedEquipmentIds?: string[];
}

export type NotificationStatus = 'acceptee' | 'en_cours' | 'terminee' | 'rappel';

export interface AppNotification {
  id: string;
  bookingId: string;
  equipmentTitle: string;
  statusType: NotificationStatus;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  location?: string;
  invoiceNumber?: string;
}
