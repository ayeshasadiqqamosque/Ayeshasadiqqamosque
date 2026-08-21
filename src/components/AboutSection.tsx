import React from 'react';
import { Building2, Heart, BookOpen, Users, Sparkles, MapPin } from 'lucide-react';
import { MOSQUE_INFO } from '../data/mosqueData';
import mosqueEntrancePhoto from '../assets/images/mosque_real_entrance_1787296901214.jpg';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#faf8f5] text-stone-900 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300/80 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>About Our Mosque</span>
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-bold text-stone-900 tracking-tight leading-tight">
            About Us
          </h2>

          <p className="font-arabic text-emerald-800 text-xl font-bold mt-2">
            مَسْجِدُ عَائِشَةَ الصِّدِّيقَةِ رَضِيَ اللَّهُ عَنْهَا
          </p>

          <p className="text-stone-600 text-base sm:text-lg mt-3 max-w-2xl mx-auto leading-relaxed">
            A spiritual sanctuary in Gaggoo Mandi dedicated to sincere worship, sacred knowledge, and compassionate brotherhood for all.
          </p>
        </div>

        {/* Story & Introduction Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Authentic Mosque Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-emerald-950 group">
              <img
                src={mosqueEntrancePhoto}
                alt="Ayesha Sadiqqa Mosque Entrance"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-stone-900/80 backdrop-blur-md border border-white/20 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white">
                      Ayesha Sadiqqa Mosque
                    </h3>
                    <p className="text-xs text-amber-300 font-arabic">
                      Gaggoo Mandi, District Vehari, Punjab
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-600/90 text-white text-[11px] font-bold">
                    Open Daily
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Introduction Narrative */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-4 text-stone-700 text-base leading-relaxed">
              <p>
                <strong>Ayesha Sadiqqa Mosque</strong> serves as a focal center of daily Islamic life for Gaggoo Mandi and surrounding localities in District Vehari. Named in honor of the Mother of the Believers, Sayyidah Ayesha Siddiqa (رضي الله عنها), the mosque embodies her noble legacy of scholarship, devotion, and community benevolence.
              </p>
              <p>
                Our doors are open every day for the five obligatory daily prayers, congregational Friday Jumu'ah gatherings, and peaceful Quranic study under the guidance of our Imam, <strong>Hafiz Ikram</strong>.
              </p>
              <p>
                Whether you are joining for daily Salah, seeking religious counsel, or participating in community initiatives, we warmly welcome you and your family.
              </p>
            </div>

            {/* Core Values / Focus Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-xs text-center space-y-1">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 mx-auto flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-xs font-semibold text-stone-500 uppercase">Sanctuary</div>
                <div className="text-sm font-bold text-stone-900">5 Daily Prayers</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-xs text-center space-y-1">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-800 mx-auto flex items-center justify-center font-bold">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="text-xs font-semibold text-stone-500 uppercase">Learning</div>
                <div className="text-sm font-bold text-stone-900">Quranic Study</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-xs text-center space-y-1">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 mx-auto flex items-center justify-center font-bold">
                  <Heart className="w-4 h-4" />
                </div>
                <div className="text-xs font-semibold text-stone-500 uppercase">Brotherhood</div>
                <div className="text-sm font-bold text-stone-900">United Ummah</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
