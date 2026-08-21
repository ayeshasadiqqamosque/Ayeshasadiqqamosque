import React, { useState } from 'react';
import { 
  Heart, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  ArrowUp,
  Clock,
  Building2,
  Users,
  MessageSquareText,
  Camera,
  Navigation
} from 'lucide-react';
import { MOSQUE_INFO, getStoredMosqueLocation } from '../data/mosqueData';
import mosqueLogoImg from '../assets/images/ayesha_siddiqa_logo_1787296321742.jpg';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenDonateModal: () => void;
  onOpenPrayerSchedule: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onOpenDonateModal,
  onOpenPrayerSchedule,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const location = getStoredMosqueLocation();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (sectionId: string) => {
    setActiveTab(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', targetId: 'home' },
    { label: 'Prayer Times', targetId: 'prayer-times' },
    { label: 'Events', targetId: 'events' },
    { label: 'About Us', targetId: 'about' },
    { label: 'Facilities', targetId: 'facilities' },
    { label: 'Community Services', targetId: 'services' },
    { label: 'Ask Imam', targetId: 'ask-imam' },
    { label: 'Gallery', targetId: 'gallery' },
    { label: 'Location', targetId: 'location' },
    { label: 'Contact Us', targetId: 'contact' },
    { label: 'Donate & Sadaqah', targetId: 'donate-sadaqah' },
  ];

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-emerald-950/80 relative">
      {/* Top Spiritual Dua Bar */}
      <div className="bg-emerald-950 py-4 px-4 border-b border-emerald-900/60 text-center">
        <p className="font-arabic text-amber-300 text-sm sm:text-base font-semibold">
          رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ وَتُبْ عَلَيْنَا إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ
        </p>
        <p className="text-[11px] text-emerald-200/80 mt-0.5">
          "Our Lord! Accept from us (this service); for Thou art the All-Hearing, the All-Knowing." (Surah Al-Baqarah 2:127)
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          {/* Mosque Info & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-amber-400/60 flex items-center justify-center shadow-lg bg-emerald-950 shrink-0">
                <img
                  src={mosqueLogoImg}
                  alt="Ayesha Sadiqqa Mosque Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Ayesha Sadiqqa Mosque
                </h3>
                <p className="font-arabic text-xs text-amber-300">
                  {MOSQUE_INFO.arabicName}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              Serving the Gaggoo Mandi community with congregational prayers, spiritual development, religious education, and charitable brotherhood.
            </p>

            <div className="space-y-2 text-xs text-stone-300 pt-1">
              <button
                onClick={() => handleNavClick('location')}
                className="flex items-start gap-2 hover:text-amber-300 transition-colors group cursor-pointer text-left"
                title="View location and directions"
              >
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="leading-relaxed underline-offset-2 hover:underline">{location.address}</span>
              </button>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{location.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{location.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column 1 */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">
              Mosque Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {navLinks.slice(0, 6).map((link) => (
                <li key={link.targetId}>
                  <button 
                    onClick={() => handleNavClick(link.targetId)} 
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column 2 */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">
              Community & Support
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {navLinks.slice(6).map((link) => (
                <li key={link.targetId}>
                  <button 
                    onClick={() => handleNavClick(link.targetId)} 
                    className="hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Friday & Contact Highlights */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">
              Visiting & Prayer
            </h4>
            <div className="space-y-2 text-xs text-stone-300">
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800">
                <div className="font-bold text-amber-300">Friday Jumu'ah</div>
                <div className="text-[11px] text-stone-300 mt-0.5">Khutbah 01:00 PM</div>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800">
                <div className="font-bold text-emerald-300">Imam Hafiz Ikram</div>
                <div className="text-[11px] text-stone-300 mt-0.5">امام مسجد: حافظ اکرام</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} Ayesha Sadiqqa Mosque. All rights reserved. Gaggoo Mandi, District Vehari.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white transition-colors cursor-pointer"
            title="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
