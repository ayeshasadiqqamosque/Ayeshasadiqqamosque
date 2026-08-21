import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  Share2, 
  X, 
  Heart,
  Info,
  CalendarCheck,
  ChevronRight,
  UserCheck,
  ShieldCheck
} from 'lucide-react';
import { MOSQUE_EVENTS, MOSQUE_INFO } from '../data/mosqueData';

export const EventsSection: React.FC = () => {
  const [isDetailsOpen, setIsDetailsOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const miladEvent = MOSQUE_EVENTS[0];

  const handleShare = async () => {
    const shareData = {
      title: miladEvent.title,
      text: `${miladEvent.title}\nAttendance: Brothers Only (صرف مرد حضرات)\nDate: ${miladEvent.date}\nTime: ${miladEvent.time}\nVenue: ${MOSQUE_INFO.name}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log(err);
      }
    } else {
      navigator.clipboard.writeText(`${miladEvent.title}\nAttendance: Brothers Only (صرف مرد حضرات)\nDate: ${miladEvent.date}\nTime: ${miladEvent.time}\nVenue: ${MOSQUE_INFO.name}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  return (
    <section 
      id="events" 
      aria-label="Mosque Upcoming Event"
      className="py-16 sm:py-24 bg-[#f8f6f0] text-stone-900 relative overflow-hidden border-b border-stone-200"
    >
      {/* Subtle Islamic Motif Geometric Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#065f46_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300 text-xs font-bold shadow-sm mb-3">
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>خاص تقریب • Special Mosque Gathering</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900">
            Upcoming Event
          </h2>

          <p className="text-base sm:text-lg text-emerald-800 font-semibold mt-2">
            Ayesha Siddiqa Mosque
          </p>
        </div>

        {/* Single Milad Event Grand Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-emerald-950 via-stone-900 to-emerald-950 text-white p-6 sm:p-10 md:p-12 shadow-2xl border-2 border-emerald-700/60 overflow-hidden">
          
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-44 h-44 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-44 h-44 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            
            {/* Badges & Arabic Calligraphy Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-800/80 pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold">
                  <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>Rabi-ul-Awwal Mubarak</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-900/90 border border-emerald-600/70 text-emerald-200 text-xs font-bold shadow-sm">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Males / Brothers Only (صرف برادرانِ اسلام)</span>
                </div>
              </div>

              <div className="font-arabic text-amber-300 text-base sm:text-xl font-bold tracking-wide">
                {miladEvent.arabicTitle}
              </div>
            </div>

            {/* Event Main Title */}
            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-wide leading-tight">
                {miladEvent.title}
              </h3>
              
              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-3xl">
                {miladEvent.description}
              </p>
            </div>

            {/* Key Information Cards: Date, Time, Venue, Attendance */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              
              {/* Date Card */}
              <div className="p-4 rounded-2xl bg-stone-900/80 border border-emerald-800/60 flex items-start gap-3 backdrop-blur-sm shadow-md">
                <div className="w-10 h-10 rounded-xl bg-emerald-900/90 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-700">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    Event Date
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {miladEvent.date}
                  </div>
                  <div className="text-[11px] text-stone-400">
                    Rabi-ul-Awwal
                  </div>
                </div>
              </div>

              {/* Time Card */}
              <div className="p-4 rounded-2xl bg-stone-900/80 border border-emerald-800/60 flex items-start gap-3 backdrop-blur-sm shadow-md">
                <div className="w-10 h-10 rounded-xl bg-emerald-900/90 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-700">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    Event Time
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {miladEvent.time}
                  </div>
                  <div className="text-[11px] text-stone-400">
                    Evening Gathering
                  </div>
                </div>
              </div>

              {/* Venue & Attendance Card */}
              <div className="p-4 rounded-2xl bg-stone-900/80 border border-emerald-800/60 flex items-start gap-3 backdrop-blur-sm shadow-md">
                <div className="w-10 h-10 rounded-xl bg-emerald-900/90 text-amber-400 flex items-center justify-center shrink-0 border border-emerald-700">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    Venue & Attendance
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {miladEvent.location}
                  </div>
                  <div className="text-[11px] text-amber-300 font-semibold">
                    Males Only • صرف مرد حضرات
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: View Event Details & Share */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-emerald-800/80">
              <div className="flex items-center gap-2 text-xs text-stone-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-emerald-200">صرف برادرانِ اسلام (مرد حضرات) کے لیے مخصوص تقریب</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleShare}
                  className="px-4 py-3 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 hover:text-white border border-stone-700 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  title="Share Event"
                  aria-label="Share Event"
                >
                  <Share2 className="w-4 h-4 text-amber-400" />
                  <span>{copiedLink ? 'Copied Details!' : 'Share Event'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsDetailsOpen(true)}
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer hover:scale-[1.02] active:scale-98"
                  aria-label="View Event Details"
                >
                  <Info className="w-4 h-4 text-stone-950" />
                  <span>View Event Details</span>
                  <ChevronRight className="w-4 h-4 text-stone-950" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prominent Event Details Modal */}
      {isDetailsOpen && (
        <div 
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setIsDetailsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Milad Event Details"
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 duration-200 text-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsDetailsOpen(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="space-y-6">
              
              {/* Header */}
              <div className="pb-4 border-b border-stone-200">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 text-xs font-bold mb-2">
                  <CalendarCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Mosque Event Details</span>
                </div>
                
                <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900 leading-tight">
                  {miladEvent.title}
                </h3>

                <p className="font-arabic text-amber-800 text-lg font-bold mt-1">
                  {miladEvent.arabicTitle}
                </p>
              </div>

              {/* Event Specification List */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-amber-800 uppercase">Attendance</div>
                    <div className="text-sm font-bold text-amber-950">Brothers / Males Only (صرف مرد حضرات)</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-stone-500 uppercase">Date</div>
                    <div className="text-sm font-bold text-stone-900">{miladEvent.date}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-stone-500 uppercase">Time</div>
                    <div className="text-sm font-bold text-stone-900">{miladEvent.time}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-stone-500 uppercase">Location / Venue</div>
                    <div className="text-sm font-bold text-stone-900">{miladEvent.location}</div>
                  </div>
                </div>
              </div>

              {/* Attendance Clarification Note */}
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-relaxed flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong>صرف برادرانِ اسلام (Males Only):</strong> یہ محفلِ پاک صرف مرد حضرات / برادرانِ اسلام کے لیے مخصوص ہے۔ تمام برادران کو شرکت کی دعوت دی جاتی ہے۔
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex-1 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-emerald-700" />
                  <span>{copiedLink ? 'Copied!' : 'Share Event'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsDetailsOpen(false)}
                  className="flex-1 py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                  <span>Close Details</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
