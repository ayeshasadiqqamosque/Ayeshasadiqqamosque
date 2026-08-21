export interface PrayerTime {
  id: 'fajr' | 'shurooq' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  name: string;
  arabic: string;
  urdu: string;
  adhan: string;
  iqamah: string;
  isPassed?: boolean;
  isNext?: boolean;
  isCurrent?: boolean;
  benefit: string;
}

export interface JummahSchedule {
  shift: number;
  title: string;
  bayanTime: string;
  khutbahTime: string;
  salatTime: string;
  khateeb: string;
  language: string;
  hall: string;
}

export interface MonthlyPrayerRow {
  day: number;
  date: string;
  fajrAdhan: string;
  fajrIqamah: string;
  sunrise: string;
  dhuhrAdhan: string;
  dhuhrIqamah: string;
  asrAdhan: string;
  asrIqamah: string;
  maghrib: string;
  ishaAdhan: string;
  ishaIqamah: string;
}

export interface DonationCause {
  id: string;
  title: string;
  urduTitle?: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  donorsCount: number;
  category: 'sadaqah' | 'zakat' | 'building' | 'madrasah' | 'ramadan' | 'relief';
  icon: string;
  badge: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  email: string;
  amount: number;
  causeId: string;
  causeTitle: string;
  frequency: 'one-time' | 'monthly' | 'weekly';
  date: string;
  paymentMethod: string;
  receiptNumber: string;
}

export interface ZakatCalculation {
  goldGrams: number;
  goldRate: number;
  silverGrams: number;
  silverRate: number;
  cashOnHand: number;
  bankBalance: number;
  stocksShares: number;
  businessGoods: number;
  moneyOwedToYou: number;
  liabilitiesDebts: number;
  immediateBills: number;
  currency: string;
  nisabStandard: 'gold' | 'silver';
}

export interface MaktabCourse {
  id: string;
  title: string;
  arabicTitle: string;
  ageGroup: string;
  schedule: string;
  days: string;
  instructor: string;
  monthlyFee: number;
  capacity: number;
  enrolled: number;
  description: string;
  syllabus: string[];
  status: 'Open for Enrollment' | 'Waitlist' | 'Ongoing';
}

export interface CommunityService {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  icon: string;
  keyFeatures: string[];
  leadPerson: string;
  timing: string;
  contactEmail: string;
  emergencyPhone?: string;
}

export interface MosqueEvent {
  id: string;
  title: string;
  arabicTitle?: string;
  speaker: string;
  date: string;
  time: string;
  location: string;
  category: 'lecture' | 'youth' | 'sisters' | 'community' | 'workshop' | 'ramadan';
  description: string;
  totalSeats: number;
  bookedSeats: number;
  isRegistrationRequired: boolean;
  featured: boolean;
}

export interface DailyReflection {
  ayahArabic: string;
  ayahEnglish: string;
  ayahUrdu: string;
  surahReference: string;
  hadithArabic: string;
  hadithEnglish: string;
  hadithUrdu: string;
  hadithSource: string;
  hadithNarrator: string;
  reflectionNote: string;
  hijriDay: string;
  hijriMonth: string;
  hijriYear: string;
}

export interface TasbeehDhikr {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  urduTranslation: string;
  target: number;
  virtue: string;
}

export interface AskImamQuestion {
  id: string;
  name: string;
  email: string;
  category: string;
  question: string;
  isConfidential: boolean;
  date: string;
}

export interface MosqueLocationConfig {
  address: string;
  urduAddress?: string;
  area: string;
  city: string;
  district: string;
  province: string;
  country: string;
  latitude?: string;
  longitude?: string;
  useCoordinatesForMaps?: boolean;
  customMapEmbedUrl?: string;
  customGoogleMapsUrl?: string;
  phone?: string;
  whatsappPhone?: string;
  email?: string;
  landmark?: string;
  visitingHours?: string;
}

