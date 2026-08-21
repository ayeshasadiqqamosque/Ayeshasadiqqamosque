import React from 'react';
import { 
  Heart, 
  MapPin, 
  Clock, 
  Navigation, 
  Sparkles, 
  Moon, 
  Sun, 
  Phone, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { INITIAL_PRAYER_TIMES, MOSQUE_INFO } from '../data/mosqueData';
import mosqueLogoImg from '../assets/images/ayesha_siddiqa_logo_1787296321742.jpg';
import mosqueEntrancePhoto from '../assets/images/mosque_real_entrance_1787296901214.jpg';

interface HeroSectionProps {
  onScrollToPrayerTimes: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToPrayerTimes,
  onNavigate,
}) => {
  const fajrTime = INITIAL_PRAYER_TIMES.find(p => p.id === 'fajr')?.adhan || '04:45 AM';
  const maghribTime = INITIAL_PRAYER_TIMES.find(p => p.id === 'maghrib')?.adhan || '08:15 PM';

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-emerald-950 text-white scroll-mt-0">
      
      {/* Background: Original Mosque Front Photograph with Subtle Professional Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={mosqueEntrancePhoto}
          alt="Ayesha Sadiqqa Mosque Front Entrance"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75"
        />
        {/* Subtle Dark Emerald & Charcoal Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-stone-950/80 to-emerald-950/95"></div>
        {/* Subtle Islamic Motif */}
        <div className="absolute inset-0 islamic-pattern opacity-25"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center flex flex-col items-center justify-center space-y-6">
        
        {/* Official Mosque Crest Logo */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full blur-sm opacity-80 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-amber-300 shadow-2xl bg-emerald-950 p-0.5">
            <img
              src={mosqueLogoImg}
              alt="Ayesha Sadiqqa Mosque Crest"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Sacred Arabic Calligraphy */}
        <div className="font-arabic text-2xl sm:text-3xl md:text-4xl text-amber-300 font-semibold tracking-wide drop-shadow-md">
          مَسْجِدُ عَائِشَةَ الصِّدِّيقَةِ رَضِيَ اللَّهُ عَنْهَا
        </div>

        {/* Main Heading: 48–64px desktop, 32–40px mobile */}
        <h1 className="font-display text-[32px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-bold tracking-tight text-white leading-tight drop-shadow-lg">
          Ayesha Sadiqqa Mosque
        </h1>

        {/* Subtitle */}
        <p className="font-display text-lg sm:text-xl md:text-2xl text-amber-200/95 font-medium tracking-wide">
          A place of prayer, peace and community
        </p>

        {/* Location Text */}
        <div className="flex justify-center max-w-2xl">
          <button
            onClick={() => onNavigate('location')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-emerald-500/40 hover:border-amber-400/80 text-xs sm:text-sm text-stone-200 hover:text-white transition-all cursor-pointer shadow-md"
            title="Click to view location and directions"
          >
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-stone-300">
              <strong className="text-white">Location:</strong> Chak No. 187, Street No. 1, Gaggoo Mandi, District Vehari, Punjab, Pakistan
            </span>
          </button>
        </div>

        {/* Main Buttons */}
        <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
          <button
            id="hero-btn-prayer-times"
            onClick={onScrollToPrayerTimes}
            className="px-7 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-[15px] sm:text-[16px] shadow-xl shadow-emerald-950/60 flex items-center gap-2.5 transition-all transform active:scale-95 cursor-pointer border border-emerald-500/50"
          >
            <Clock className="w-5 h-5 text-amber-300" />
            <span>Prayer Times</span>
          </button>

          <button
            id="hero-btn-get-directions"
            onClick={() => onNavigate('location')}
            className="px-7 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-100 hover:text-white font-semibold text-[15px] sm:text-[16px] border border-stone-600 hover:border-amber-400 shadow-xl flex items-center gap-2.5 transition-all transform active:scale-95 cursor-pointer"
          >
            <Navigation className="w-5 h-5 text-amber-400" />
            <span>Get Directions</span>
          </button>
        </div>

        {/* Quick Highlights Row for Mobile & Desktop */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-4xl text-left">
          
          {/* Suhoor & Iftar Card */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-950/70 border border-emerald-700/50 backdrop-blur-md flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-900/90 text-amber-400 flex items-center justify-center shrink-0">
                <Sun className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-stone-300">Iftar (Maghrib)</div>
                <div className="text-xs sm:text-sm font-bold text-amber-300">{maghribTime}</div>
              </div>
            </div>
            <button 
              onClick={onScrollToPrayerTimes}
              className="text-[11px] text-emerald-300 hover:text-amber-300 flex items-center gap-1 font-medium cursor-pointer"
            >
              <span>View 5 Salah</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Jummah Mubarak Card */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-950/70 border border-emerald-700/50 backdrop-blur-md flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-stone-300">Friday Jumu'ah</div>
                <div className="text-xs sm:text-sm font-bold text-white">Khutbah 01:00 PM</div>
              </div>
            </div>
            <span className="font-arabic text-amber-300 text-xs font-bold">صَلَاةُ الْجُمُعَةِ</span>
          </div>

          {/* 24/7 Janazah Support Card */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-stone-900/80 border border-red-900/50 backdrop-blur-md flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-950/90 text-red-400 flex items-center justify-center shrink-0 border border-red-800">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-stone-300">Janazah Support</div>
                <div className="text-xs sm:text-sm font-bold text-red-200">24/7 Helpline</div>
              </div>
            </div>
            <a 
              href={`tel:${MOSQUE_INFO.emergencyFuneralPhone.replace(/[^0-9+]/g, '')}`} 
              className="text-[11px] text-red-300 hover:text-red-100 font-semibold underline"
            >
              Call Desk
            </a>
          </div>

        </div>

      </div>

    </section>
  );
};
