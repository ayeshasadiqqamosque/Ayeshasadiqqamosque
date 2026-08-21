import React from 'react';
import { CheckCircle2, ShieldCheck, Droplet, Radio, Wind, Sparkles, Building } from 'lucide-react';
import mosqueHallImg from '../assets/images/mosque_real_hall_1787296958554.jpg';
import mosqueWuduImg from '../assets/images/mosque_real_wudu_1787296929834.jpg';
import mosqueMinaretImg from '../assets/images/mosque_real_minaret_1787296915446.jpg';

export const FacilitiesSection: React.FC = () => {
  const facilitiesList = [
    {
      id: 'main-hall',
      title: 'Main Prayer Sanctuary',
      urduTitle: 'مرکزی ہال و جائے نماز',
      description: 'Spacious carpeted prayer hall accommodating daily congregational Salah and Friday Jumu’ah gatherings in complete peace and tranquility.',
      image: mosqueHallImg,
      badge: 'Main Hall',
    },
    {
      id: 'wudu-area',
      title: 'Wudu Khana (Ablution Area)',
      urduTitle: 'وضو خانہ',
      description: 'Dedicated clean ablution area equipped with running water taps, comfortable seating stools, and clean tiled flooring.',
      image: mosqueWuduImg,
      badge: 'Ablution',
    },
    {
      id: 'minaret-adhan',
      title: 'Minaret & Audio Broadcast System',
      urduTitle: 'مینار و ساؤنڈ سسٹم',
      description: 'Elevated minaret broadcasting the sacred call to prayer (Adhan) clearly across the neighbourhood five times a day.',
      image: mosqueMinaretImg,
      badge: 'Adhan Tower',
    },
  ];

  return (
    <section id="facilities" className="py-20 sm:py-24 bg-white text-stone-900 relative scroll-mt-16 border-t border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300/80 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building className="w-3.5 h-3.5 text-emerald-700" />
            <span>Mosque Premises</span>
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-bold text-stone-900 tracking-tight leading-tight">
            Facilities
          </h2>

          <p className="text-stone-600 text-base sm:text-lg mt-3 max-w-2xl mx-auto leading-relaxed">
            Clean, accessible, and well-maintained spaces designed for congregational worship, wudu, and spiritual focus.
          </p>
        </div>

        {/* Facilities Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilitiesList.map((facility) => (
            <div
              key={facility.id}
              className="rounded-3xl bg-stone-50 border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col group"
            >
              {/* Facility Image */}
              <div className="relative h-56 w-full overflow-hidden bg-stone-200">
                <img
                  src={facility.image}
                  alt={facility.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-900/90 backdrop-blur-xs text-amber-300 text-xs font-semibold border border-emerald-700/60 shadow-sm">
                    {facility.badge}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="font-arabic text-xs font-bold text-emerald-800">
                    {facility.urduTitle}
                  </div>
                  <h3 className="font-display font-bold text-xl text-stone-900 leading-snug">
                    {facility.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed pt-1">
                    {facility.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/60 flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Maintained Daily for Worshippers</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
