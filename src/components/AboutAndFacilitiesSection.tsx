import React from 'react';
import { 
  Building2, 
  BookOpen, 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Users, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Compass 
} from 'lucide-react';
import { MOSQUE_INFO } from '../data/mosqueData';
import mosqueLogoImg from '../assets/images/ayesha_siddiqa_logo_1787296321742.jpg';

export const AboutAndFacilitiesSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-4 h-4 text-emerald-700" />
            <span>Our Noble Legacy & Community Home</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            About Ayesha Siddiqa Mosque
          </h2>

          <p className="font-arabic text-emerald-800 text-xl font-bold mt-2">
            مَسْجِدُ وَمَرْكَزُ أُمِّ الْمُؤْمِنِينَ عَائِشَةَ الصِّدِّيقَةِ رَضِيَ اللَّهُ عَنْهَا
          </p>

          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto leading-relaxed">
            Named in honour of our beloved Mother of the Believers, Sayyidah Ayesha Siddiqa (رضي الله عنها) — the beacon of scholarship, eloquence, and generosity in Islamic history.
          </p>
        </div>

        {/* Tribute & Vision Split Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-block px-3 py-1 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
              The Beacon of Islamic Knowledge
            </div>

            <h3 className="font-display text-2xl font-bold text-stone-900 leading-snug">
              Inspired by Wisdom, Scholarship & Community Unity
            </h3>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Established in <strong>{MOSQUE_INFO.establishedYear}</strong>, Ayesha Siddiqa Mosque was founded with the aspiration to be a vibrant spiritual sanctuary where the community gathers for daily 5 congregational prayers, families find peace, the needy receive compassionate relief, and seekers of knowledge attend public Dars-e-Quran and Hadith halaqahs.
            </p>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Just as Sayyidah Ayesha (R.A) taught the greatest companions and jurists, our mosque provides open educational lectures, sisters welfare circles, and youth mentorship for the broader community.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                <strong className="text-emerald-900 block text-sm font-bold">1,800+</strong>
                <span className="text-stone-500">Congregation Capacity</span>
              </div>
              <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200">
                <strong className="text-emerald-900 block text-sm font-bold">Daily</strong>
                <span className="text-stone-500">Dars-e-Hadith & Halaqah</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-stone-950 p-6 sm:p-8 text-white shadow-2xl border border-emerald-700/60 space-y-4">
              <div className="flex items-center gap-2 text-amber-300">
                <Sparkles className="w-5 h-5" />
                <h4 className="font-bold text-base uppercase tracking-wider">Our Core Pillars of Service</h4>
              </div>

              <div className="space-y-3 text-xs text-stone-200">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-800 flex items-center justify-center text-amber-300 font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <strong className="text-white">Preserving the Sunnah & Salah:</strong> Daily 5 congregational prayers, 2 Friday Jummah shifts, and inspiring Ramadan Taraweeh.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-800 flex items-center justify-center text-amber-300 font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <strong className="text-white">Open Knowledge & Halaqahs:</strong> Daily Dars-e-Quran, Hadith explanation after Maghrib, and Seerah seminars.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-800 flex items-center justify-center text-amber-300 font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <strong className="text-white">Empowering Sisters & Families:</strong> Dedicated sisters mezzanine with private wudu, mother-toddler mornings, and counseling.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-800 flex items-center justify-center text-amber-300 font-bold shrink-0 mt-0.5">
                    4
                  </div>
                  <div>
                    <strong className="text-white">Charity & Janazah Bereavement:</strong> 100% Zakat policy, weekly food bank, and 24/7 funeral service.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 8 Facilities Grid */}
        <div id="facilities" className="mb-14 scroll-mt-20">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="font-display text-2xl font-bold text-stone-900">
              Mosque Facilities & Architecture
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Purpose-built spaces ensuring comfort, accessibility, and serenity for all worshippers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOSQUE_INFO.facilities.map((fac, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 hover:border-emerald-500 hover:shadow-md transition-all space-y-2 group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-800 group-hover:text-amber-300 transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-sm text-stone-900 group-hover:text-emerald-800 transition-colors">
                  {fac.title}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {fac.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Location & Visiting Guide Box */}
        <div className="rounded-3xl bg-stone-950 text-white p-6 sm:p-8 shadow-xl border border-stone-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-amber-400">
              <MapPin className="w-5 h-5" />
              <h3 className="font-display text-xl font-bold text-white">
                Location & Visitor Guidelines
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              We welcome worshippers, neighbours, school visits, and people of all faiths. The mosque is open daily from 20 minutes before Fajr until 30 minutes after Isha prayer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-300 pt-2">
              <div className="p-3 bg-stone-900 rounded-xl border border-stone-800 space-y-1">
                <div className="text-amber-300 font-bold">Address & Directions:</div>
                <div className="text-stone-200">{MOSQUE_INFO.address}</div>
                <div className="text-[11px] text-stone-400">5 min walk from Green Crescent Station</div>
              </div>

              <div className="p-3 bg-stone-900 rounded-xl border border-stone-800 space-y-1">
                <div className="text-amber-300 font-bold">Parking & Access:</div>
                <div>Onsite 45 parking bays + free street parking after 5:30 PM & weekends.</div>
                <div className="text-[11px] text-stone-400">Designated disabled bays & bicycle racks</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
              <a
                href={`tel:${MOSQUE_INFO.phone.replace(/[^0-9+]/g, '')}`}
                className="text-stone-300 hover:text-amber-300 flex items-center gap-1.5 font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{MOSQUE_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${MOSQUE_INFO.email}`}
                className="text-stone-300 hover:text-amber-300 flex items-center gap-1.5 font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>{MOSQUE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Location Preview Box */}
          <div className="lg:col-span-5 bg-emerald-950/80 p-5 rounded-2xl border border-emerald-800/80 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-900 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>

            <div>
              <div className="font-bold text-sm text-stone-100">Ayesha Siddiqa Mosque</div>
              <div className="text-xs text-emerald-300 mt-0.5">Gaggoo Mandi, District Vehari, Punjab</div>
            </div>

            <div className="w-full bg-stone-900/80 p-3 rounded-xl border border-stone-800 text-[11px] text-stone-300 space-y-1 text-left">
              <div>📍 <strong>Address:</strong> Chak No. 187, Street No. 1, Gaggoo Garden</div>
              <div>🕌 <strong>Main Entrance:</strong> Authentic Red-Brick Arch Gateway</div>
              <div>✨ <strong>Visiting:</strong> Open daily for 5 congregational prayers & Tahajjud</div>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MOSQUE_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span>Get Directions</span>
              </a>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MOSQUE_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-stone-700"
              >
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
