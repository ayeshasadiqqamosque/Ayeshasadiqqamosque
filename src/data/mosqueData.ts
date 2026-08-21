import {
  PrayerTime,
  JummahSchedule,
  MonthlyPrayerRow,
  DonationCause,
  MaktabCourse,
  CommunityService,
  MosqueEvent,
  DailyReflection,
  TasbeehDhikr,
  MosqueLocationConfig,
} from '../types';

export const DEFAULT_MOSQUE_LOCATION: MosqueLocationConfig = {
  address: 'Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, District Vehari, Punjab, Pakistan',
  urduAddress: 'چک نمبر 187، گلی نمبر 1، گگو گارڈن، گگو منڈی، ضلع وہاڑی، پنجاب، پاکستان',
  area: 'Chak No. 187, Street No. 1, Gaggoo Garden',
  city: 'Gaggoo Mandi',
  district: 'District Vehari',
  province: 'Punjab',
  country: 'Pakistan',
  latitude: '',
  longitude: '',
  useCoordinatesForMaps: false,
  customMapEmbedUrl: '',
  customGoogleMapsUrl: '',
  phone: '+92 300 0000000',
  whatsappPhone: '+92 300 0000000',
  email: 'info@ayeshasiddiqamosque.org',
  landmark: 'Near Gaggoo Garden Main Street, Gaggoo Mandi',
  visitingHours: 'Open daily 24/7 for 5 congregational prayers, Tahajjud & Dars-e-Quran',
};

const LOCATION_STORAGE_KEY = 'ayesha_mosque_location_config_v1';

export function getStoredMosqueLocation(): MosqueLocationConfig {
  if (typeof window === 'undefined') return DEFAULT_MOSQUE_LOCATION;
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (!raw) return DEFAULT_MOSQUE_LOCATION;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_MOSQUE_LOCATION, ...parsed };
  } catch (e) {
    console.error('Error loading mosque location from storage:', e);
    return DEFAULT_MOSQUE_LOCATION;
  }
}

export function saveStoredMosqueLocation(config: MosqueLocationConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new CustomEvent('mosque_location_updated', { detail: config }));
  } catch (e) {
    console.error('Error saving mosque location to storage:', e);
  }
}

export function getGoogleMapsLinks(config: MosqueLocationConfig = getStoredMosqueLocation()) {
  const destinationQuery = (config.useCoordinatesForMaps && config.latitude && config.longitude)
    ? `${config.latitude.trim()},${config.longitude.trim()}`
    : config.address;

  const encodedQuery = encodeURIComponent(destinationQuery);
  
  // Directions link
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
  
  // Search / Open link
  const searchUrl = config.customGoogleMapsUrl?.trim() || `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  // Interactive Embed URL (Standard Google Maps iframe generator)
  const embedUrl = config.customMapEmbedUrl?.trim() || `https://maps.google.com/maps?q=${encodedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return {
    directionsUrl,
    searchUrl,
    embedUrl,
    destinationQuery,
  };
}

export const MOSQUE_INFO = {
  name: 'Ayesha Siddiqa Mosque',
  arabicName: 'مسجد عائشة الصدیقة',
  tagline: 'A Sanctuary of Faith, Knowledge & Compassionate Community Service',
  address: 'Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, District Vehari, Punjab, Pakistan',
  phone: '+92 300 0000000',
  emergencyFuneralPhone: '+92 300 0000000',
  email: 'info@ayeshasiddiqamosque.org',
  charityNumber: 'Gaggoo Mandi Religious & Community Trust',
  imamName: 'Hafiz Ikram',
  headTeacher: 'Ustadha Maryam Siddiqui',
  establishedYear: '1998',
  capacity: '1,800 Worshippers',
  facilities: [
    { title: 'Main Prayer Hall', desc: 'Accommodates brothers with climate cooling & acoustics' },
    { title: 'Dedicated Sisters Section', desc: 'Spacious dedicated hall with live sound stream' },
    { title: 'Modern Wudu Facilities', desc: 'Clean tiled ablution stations with brass taps and seating' },
    { title: 'Dars-e-Quran & Hadith Halaqah', desc: 'Daily Quranic lectures and Hadith circles' },
    { title: '24/7 Janazah & Mortuary', desc: 'Ghusl services, Janazah prayers, and funeral assistance' },
    { title: 'Community Support Desk', desc: 'Serving local needy with 100% Zakat distribution and food parcels' },
    { title: 'Islamic Library', desc: 'Classical & contemporary books in Arabic, Urdu, and English' },
    { title: 'Easy Wheelchair Access', desc: 'Step-free entrance and accessible restrooms' },
  ],
};


export const INITIAL_PRAYER_TIMES: PrayerTime[] = [
  {
    id: 'fajr',
    name: 'Fajr',
    arabic: 'الفجر',
    urdu: 'فجر',
    adhan: '04:45 AM',
    iqamah: '05:15 AM',
    benefit: 'Whoever prays Fajr is under the protection of Allah. (Sahih Muslim)',
  },
  {
    id: 'shurooq',
    name: 'Sunrise (Shurooq)',
    arabic: 'الشروق',
    urdu: 'طلوعِ آفتاب',
    adhan: '06:05 AM',
    iqamah: '06:05 AM',
    benefit: 'Time when dawn prayer concludes and Ishraq begins after 15 minutes.',
  },
  {
    id: 'dhuhr',
    name: 'Dhuhr',
    arabic: 'الظهر',
    urdu: 'ظہر',
    adhan: '01:15 PM',
    iqamah: '01:30 PM',
    benefit: 'The gates of heaven are opened at this hour. (Sunan at-Tirmidhi)',
  },
  {
    id: 'asr',
    name: 'Asr',
    arabic: 'العصر',
    urdu: 'عصر',
    adhan: '05:40 PM',
    iqamah: '06:00 PM',
    benefit: 'Whoever prays the two cool prayers (Fajr & Asr) will enter Jannah. (Bukhari)',
  },
  {
    id: 'maghrib',
    name: 'Maghrib',
    arabic: 'المغرب',
    urdu: 'مغرب',
    adhan: '08:15 PM',
    iqamah: '08:20 PM',
    benefit: 'Hasten to offer Maghrib prayer as soon as the sun sets.',
  },
  {
    id: 'isha',
    name: 'Isha',
    arabic: 'العشاء',
    urdu: 'عشاء',
    adhan: '09:45 PM',
    iqamah: '10:00 PM',
    benefit: 'Praying Isha in congregation is like praying half the night. (Muslim)',
  },
];

export const JUMMAH_SCHEDULES: JummahSchedule[] = [
  {
    shift: 1,
    title: 'First Jummah (English & Urdu Bayan)',
    bayanTime: '12:30 PM',
    khutbahTime: '01:00 PM',
    salatTime: '01:15 PM',
    khateeb: 'Hafiz Ikram',
    language: 'English & Urdu with Arabic Khutbah',
    hall: 'Main Prayer Hall & Sisters Upper Mezzanine',
  },
  {
    shift: 2,
    title: 'Second Jummah (Youth & Workers)',
    bayanTime: '01:45 PM',
    khutbahTime: '02:00 PM',
    salatTime: '02:15 PM',
    khateeb: 'Mufti Zubair Ahmed (Graduate of Darul Uloom)',
    language: 'English with Arabic Khutbah',
    hall: 'Main Prayer Hall & Sisters Upper Mezzanine',
  },
];

export const MONTHLY_TIMETABLE: MonthlyPrayerRow[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const fajrMin = Math.max(30, 45 - Math.floor(i * 0.4));
  const sunriseMin = Math.max(0, 5 - Math.floor(i * 0.5));
  const maghribMin = Math.min(55, 15 + Math.floor(i * 0.7));
  const ishaMin = Math.min(59, 45 + Math.floor(i * 0.5));

  return {
    day,
    date: `${day.toString().padStart(2, '0')} Rabi' al-Awwal 1448`,
    fajrAdhan: `04:${fajrMin.toString().padStart(2, '0')} AM`,
    fajrIqamah: '05:15 AM',
    sunrise: `06:${Math.abs(sunriseMin).toString().padStart(2, '0')} AM`,
    dhuhrAdhan: '01:15 PM',
    dhuhrIqamah: '01:30 PM',
    asrAdhan: '05:40 PM',
    asrIqamah: '06:00 PM',
    maghrib: `08:${maghribMin.toString().padStart(2, '0')} PM`,
    ishaAdhan: `09:${ishaMin.toString().padStart(2, '0')} PM`,
    ishaIqamah: '10:00 PM',
  };
});

export const DONATION_CAUSES: DonationCause[] = [
  {
    id: 'expansion',
    title: 'Mosque Expansion & Green Energy Solar Roof',
    urduTitle: 'مسجد کی توسیع اور سولر پروجیکٹ',
    description: 'Constructing extra ablution stations, a dedicated elderly lift, and 60kW solar panels to make our Masjid 100% green and eco-friendly.',
    targetAmount: 150000,
    raisedAmount: 98450,
    donorsCount: 420,
    category: 'building',
    icon: 'Building2',
    badge: 'Urgent Priority',
  },
  {
    id: 'maktab-orphans',
    title: 'Madrasah Quran & Orphan Sponsorship',
    urduTitle: 'یتیم بچوں کی قرآنی تعلیم کی کفالت',
    description: 'Provide full scholarships, textbooks, and daily nutritious meals for 85 underprivileged and orphan children learning Quran Nazra and Hifz.',
    targetAmount: 40000,
    raisedAmount: 31200,
    donorsCount: 185,
    category: 'madrasah',
    icon: 'GraduationCap',
    badge: 'Sadaqah Jariyah',
  },
  {
    id: 'zakat-al-maal',
    title: 'Zakat-ul-Maal Local Hardship Distribution',
    urduTitle: 'زکوٰۃ المال برائے مستحقین',
    description: '100% donation policy. Directly distributed to certified local eligible families, single mothers, refugees, and those struggling with heating and food.',
    targetAmount: 80000,
    raisedAmount: 56900,
    donorsCount: 310,
    category: 'zakat',
    icon: 'HeartHandshake',
    badge: '100% Donation Policy',
  },
  {
    id: 'foodbank-relief',
    title: 'Weekly Community Foodbank & Soup Kitchen',
    urduTitle: 'ہفتہ وار فوڈ بینک و لنگر',
    description: 'Serving over 250 warm meals and emergency pantry parcels every Saturday to homeless individuals and vulnerable neighbours in our district.',
    targetAmount: 25000,
    raisedAmount: 18750,
    donorsCount: 140,
    category: 'relief',
    icon: 'Utensils',
    badge: 'Active Weekly',
  },
  {
    id: 'funeral-fund',
    title: 'Janazah & Bereavement Support Fund',
    urduTitle: 'کفن و دفن فنڈ برائے غریب خاندان',
    description: 'Covering essential burial and transportation costs for deceased Muslim brothers and sisters whose families cannot afford cemetery fees.',
    targetAmount: 35000,
    raisedAmount: 24800,
    donorsCount: 165,
    category: 'sadaqah',
    icon: 'ShieldCheck',
    badge: 'Essential Service',
  },
];

export const MAKTAB_COURSES: MaktabCourse[] = [
  {
    id: 'nazra-tajweed',
    title: "Children's Quran Nazra & Qa'ida Foundation",
    arabicTitle: 'القاعدة النورانية وتجويد القرآن',
    ageGroup: 'Boys & Girls (Ages 5 - 12)',
    schedule: 'Monday to Thursday (4:45 PM - 6:30 PM)',
    days: '4 days a week',
    instructor: 'Ustadha Aisha Begum & Qari Bilal Qasmi',
    monthlyFee: 45,
    capacity: 60,
    enrolled: 52,
    description: 'Structured progress from Noorani Qaida to fluent Quran recitation with accurate Makharij (pronunciation) and Tajweed rules.',
    syllabus: ['Noorani Qaida', 'Juz Amma Recitation', 'Daily Masnoon Duas', 'Basic Fiqh of Wudu & Salah', 'Islamic Etiquettes (Adab)'],
    status: 'Open for Enrollment',
  },
  {
    id: 'hifz-program',
    title: 'Full-Time & Evening Hifz-ul-Quran Academy',
    arabicTitle: 'برنامج تحفيظ القرآن الكريم',
    ageGroup: 'Youth (Ages 9 - 18)',
    schedule: 'Mon - Fri (8:00 AM - 1:00 PM or 5:00 PM - 7:30 PM)',
    days: '5 days a week',
    instructor: 'Hafiz Ikram',
    monthlyFee: 75,
    capacity: 25,
    enrolled: 21,
    description: 'Comprehensive Quran memorization pathway with rigorous daily revision (Dhor), Tajweed masterclasses, and certified Sanad/Ijazah on completion.',
    syllabus: ['Daily Sabaq (New Lesson)', 'Sabqi (Recent revision)', 'Manzil / Dhor (Old Juz revision)', 'Tajweed Jazariyyah study', 'Spiritual Character Building'],
    status: 'Open for Enrollment',
  },
  {
    id: 'arabic-language',
    title: 'Classical Quranic Arabic & Grammar',
    arabicTitle: 'اللغة العربية وفهم القرآن',
    ageGroup: 'Teens & Adults (Men & Women sections)',
    schedule: 'Saturdays & Sundays (10:00 AM - 12:30 PM)',
    days: 'Weekend course',
    instructor: 'Ustadh Dr. Tariq Al-Mansoor',
    monthlyFee: 50,
    capacity: 40,
    enrolled: 34,
    description: 'Understand the Quran directly in Arabic without translation. Covers Madinah Books 1-3, essential Nahw (syntax) and Sarf (morphology).',
    syllabus: ['Madinah Arabic Reader', 'Core Quranic Vocabulary (85% of Quran)', 'Arabic Sentence Structure', 'Tafseer Lexicon Analysis', 'Live Quranic Paraphrasing'],
    status: 'Open for Enrollment',
  },
  {
    id: 'sisters-tarbiyah',
    title: 'Sisters Fiqh, Hadith & Tajweed Circle',
    arabicTitle: 'حلقة فقه وأحاديث للأخوات',
    ageGroup: 'Sisters (Ages 16+)',
    schedule: 'Wednesdays (10:30 AM - 12:30 PM) & Sundays (2:00 PM - 4:00 PM)',
    days: '2 days a week',
    instructor: 'Alimah Ustadha Maryam Siddiqui',
    monthlyFee: 30,
    capacity: 50,
    enrolled: 47,
    description: 'Nurturing classes on contemporary women’s Fiqh, purification of heart (Tazkiyah), parenting in Islam, and deep Seerah studies.',
    syllabus: ['Fiqh of Taharah & Salah', 'Stories of Mothers of the Believers', 'Riyad us-Saliheen Hadith Study', 'Tajweed Workshop', 'Family & Child Guidance'],
    status: 'Open for Enrollment',
  },
];

export const COMMUNITY_SERVICES: CommunityService[] = [
  {
    id: 'nikah',
    title: 'Nikah Solemnization & Marriage Registry',
    arabicTitle: 'عقد النكاح الشرعي',
    description: 'Official Islamic marriage ceremony conducted by licensed Imams with registered certificate, pre-marital counseling, and beautiful ceremony hall hire.',
    icon: 'Heart',
    keyFeatures: ['Official Nikah Certificate', 'Premarital Counseling Session', 'Capacity for 120 Guests', 'Experienced Scholar Officiant'],
    leadPerson: 'Hafiz Ikram',
    timing: 'By appointment (Weekend & Weekday slots)',
    contactEmail: 'nikah@ayeshasiddiqamosque.org',
  },
  {
    id: 'janazah',
    title: '24/7 Janazah & Funeral Bereavement Support',
    arabicTitle: 'خدمات الجنائز والدفن',
    description: 'Immediate 24-hour response for deceased Muslims: Ghusl (ritual washing), shroud (Kafan), cold mortuary facility, Janazah prayer, and cemetery arrangements.',
    icon: 'ShieldAlert',
    keyFeatures: ['24/7 Emergency Line: 07700 900114', 'Dedicated Male & Female Ghusl teams', 'Hearse Transportation Van', 'Full Legal & Death Certificate Guidance'],
    leadPerson: 'Haji Abdul Karim (Funeral Coordinator)',
    timing: '24 Hours / 7 Days a week',
    contactEmail: 'janazah@ayeshasiddiqamosque.org',
    emergencyPhone: '+44 (0) 7700 900114',
  },
  {
    id: 'ask-imam',
    title: 'Fatawa & Confidential Pastoral Counseling',
    arabicTitle: 'الاستفتاء والإرشاد الديني',
    description: 'One-on-one private sessions with Imam Hafiz Ikram for spiritual inquiries, family mediation, marital guidance, and Islamic rulings.',
    icon: 'MessageSquareText',
    keyFeatures: ['100% Confidentiality Assured', 'Experienced Imam Hafiz Ikram', 'In-Person or Online inquiries', 'Islamic rulings & Fatwa guidance'],
    leadPerson: 'Hafiz Ikram',
    timing: 'Daily after Maghrib & Isha',
    contactEmail: 'imam@ayeshasiddiqamosque.org',
  },
  {
    id: 'youth-sports',
    title: 'Youth Tarbiyah, Mentorship & Football Club',
    arabicTitle: 'نادي الشباب والتربية الرياضية',
    description: 'Engaging our youth with weekly sports tournaments, martial arts, Islamic identity discussions, university mentoring, and outdoor camping retreats.',
    icon: 'Trophy',
    keyFeatures: ['Weekly 5-a-side Football League', 'Youth Study Lounge & High-speed Wifi', 'Mentorship with Muslim Professionals', 'Annual Lake District Hiking Trip'],
    leadPerson: 'Brother Hamza Tariq (Youth Director)',
    timing: 'Fridays (6:30 PM - 9:00 PM) & Saturdays (3:00 PM - 6:00 PM)',
    contactEmail: 'youth@ayeshasiddiqamosque.org',
  },
  {
    id: 'sisters-welfare',
    title: 'Sisters Support Network & New Muslim Welcome',
    arabicTitle: 'قسم رعاية الأخوات والمهتدين الجدد',
    description: 'A warm, uplifting space for sisters and reverts to Islam. Free Welcome gift packs, mentor pairing, coffee mornings, and mother-and-toddler playgroups.',
    icon: 'Users',
    keyFeatures: ['Shahadah & Revert Care Packs', 'Weekly Mother & Toddler Playgroup', 'Monthly Sisters Social Brunch', 'Safe & Supportive Female Environment'],
    leadPerson: 'Sister Fatima Noor',
    timing: 'Mondays & Thursdays (10:00 AM - 1:00 PM)',
    contactEmail: 'sisters@ayeshasiddiqamosque.org',
  },
  {
    id: 'food-pantry',
    title: 'Community Food Bank & Essential Warm Packs',
    arabicTitle: 'بنك الطعام والمساعدات الإنسانية',
    description: 'Combating food poverty in our neighborhood by providing non-perishable groceries, fresh halal meat vouchers, winter jackets, and toiletries without discrimination.',
    icon: 'ShoppingBag',
    keyFeatures: ['No Referral Barrier', 'Emergency Food Parcels', 'Winter Blanket & Warm Clothes Drive', 'Supported by Local Donors'],
    leadPerson: 'Haji Yunus Khan',
    timing: 'Every Saturday (11:00 AM - 2:00 PM)',
    contactEmail: 'foodbank@ayeshasiddiqamosque.org',
  },
];

export const MOSQUE_EVENTS: MosqueEvent[] = [
  {
    id: 'milad-un-nabi',
    title: 'Jashn-e-Milad-un-Nabi ﷺ — Amad-e-Rasool ﷺ',
    arabicTitle: 'جشنِ میلاد النبی ﷺ — آمدِ رسول ﷺ (صرف برادرانِ اسلام)',
    speaker: 'Imam Hafiz Ikram & Ayesha Siddiqa Mosque',
    date: 'Friday of Rabi-ul-Awwal',
    time: 'Maghrib to Isha',
    location: 'Ayesha Siddiqa Mosque',
    category: 'community',
    description: 'Commemorating the blessed arrival of our Beloved Prophet Muhammad ﷺ (Jashn-e-Milad-un-Nabi ﷺ — Amad-e-Rasool ﷺ). This blessed gathering is organized for brothers (males only) on the Friday of Rabi-ul-Awwal from Maghrib to Isha.',
    totalSeats: 500,
    bookedSeats: 0,
    isRegistrationRequired: false,
    featured: true,
  },
];

export const DAILY_REFLECTION: DailyReflection = {
  ayahArabic: 'إِنَّمَا يَعْمُرُ مَسَاجِدَ اللَّهِ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ وَلَمْ يَخْشَ إِلَّا اللَّهَ',
  ayahEnglish: 'The mosques of Allah are only to be maintained by those who believe in Allah and the Last Day, establish prayer, give Zakah and fear none except Allah.',
  ayahUrdu: 'اللہ کی مسجدوں کو وہی آباد کرتے ہیں جو اللہ پر اور آخرت کے دن پر ایمان لائیں، نماز قائم کریں، زکوٰۃ دیں اور اللہ کے سوا کسی سے نہ ڈریں۔',
  surahReference: 'Surah At-Tawbah (9:18)',
  hadithArabic: 'مَنْ بَنَى لِلَّهِ مَسْجِدًا وَلَوْ كَمَفْحَصِ قَطَاةٍ أَوْ أَصْغَرَ بَنَى اللَّهُ لَهُ بَيْتًا فِي الْجَنَّةِ',
  hadithEnglish: 'Whoever builds a mosque for Allah, even if it is the size of a sandgrouse nest or smaller, Allah will build for him a house in Paradise.',
  hadithUrdu: 'جس نے اللہ کی رضا کے لیے ایک مسجد بنائی اگرچہ وہ پرندے کے گھونسلے جتنی یا اس سے بھی چھوٹی ہو، اللہ تعالیٰ اس کے لیے جنت میں ایک محل تعمیر فرمائے گا۔',
  hadithSource: 'Sunan Ibn Majah (738), Sahih al-Albani',
  hadithNarrator: 'Narrated by Sayyiduna Jabir ibn Abdullah (R.A)',
  reflectionNote: 'Every step to the house of Allah elevates your status and erases a sin. Let us keep our mosque vibrant with prayer, education, and mutual love.',
  hijriDay: '3',
  hijriMonth: "Rabi' al-Awwal",
  hijriYear: '1448 AH',
};

export const TASBEEH_AZKAR: TasbeehDhikr[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    translation: 'Glory be to Allah',
    urduTranslation: 'اللہ پاک ہے ہر عیب سے',
    target: 33,
    virtue: 'Praising Allah fills the scales of good deeds on the Day of Judgment.',
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'All praise is due to Allah',
    urduTranslation: 'تمام تعریفیں اللہ کے لیے ہیں',
    target: 33,
    virtue: 'The best supplication is Alhamdulillah, bringing barakah into all affairs.',
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'Allah is the Greatest',
    urduTranslation: 'اللہ سب سے بڑا ہے',
    target: 34,
    virtue: 'Declaring Allah’s ultimate greatness over all worries and obstacles.',
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullah wa atubu ilayh',
    translation: 'I seek forgiveness from Allah and repent to Him',
    urduTranslation: 'میں اللہ سے بخشش مانگتا ہوں اور اسی کی طرف رجوع کرتا ہوں',
    target: 100,
    virtue: 'Removes grief, opens sustenance, and purifies the heart from sins.',
  },
  {
    id: 'durood-ibrahim',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ',
    transliteration: 'Allahumma salli ala Muhammad wa ala ali Muhammad',
    translation: 'O Allah, bestow peace and blessings upon Muhammad and the family of Muhammad',
    urduTranslation: 'اے اللہ! رحمت نازل فرما حضرت محمدﷺ پر اور آپﷺ کی آل پر',
    target: 100,
    virtue: 'Whoever sends one blessing upon the Prophet ﷺ, Allah sends ten blessings upon him.',
  },
  {
    id: 'la-ilaha-illallah',
    arabic: 'لَا إِلٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration: 'La ilaha illallahu wahdahu la sharika lah',
    translation: 'There is no god but Allah alone, with no partner',
    urduTranslation: 'اللہ کے سوا کوئی معبود نہیں، وہ یکتا ہے اس کا کوئی شریک نہیں',
    target: 100,
    virtue: 'The most superior word of Tawheed and key to Paradise.',
  },
  {
    id: 'lahawla',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ',
    transliteration: 'La hawla wa la quwwata illa billahil aliyyil azeem',
    translation: 'There is no power nor strength except through Allah, the Most High, the Most Great',
    urduTranslation: 'گناہوں سے بچنے کی طاقت اور نیکی کرنے کی قوت صرف اللہ ہی کی طرف سے ہے',
    target: 40,
    virtue: 'A treasure from under the Throne of Allah (Arsh).',
  },
];

export const NISAB_DEFAULTS = {
  goldRatePerGram: 82.5, // USD / GBP standard equivalent
  silverRatePerGram: 1.05,
  goldNisabGrams: 87.48, // 7.5 tola
  silverNisabGrams: 612.36, // 52.5 tola
};
