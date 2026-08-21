import React, { useState } from 'react';
import { 
  Heart, 
  ShieldAlert, 
  MessageSquareText, 
  Trophy, 
  Users, 
  ShoppingBag, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  ArrowRight,
  X
} from 'lucide-react';
import { COMMUNITY_SERVICES, MOSQUE_INFO } from '../data/mosqueData';
import { CommunityService } from '../types';

interface ServicesSectionProps {
  onOpenAskImam: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenAskImam }) => {
  const [selectedService, setSelectedService] = useState<CommunityService | null>(null);
  const [serviceBookingModal, setServiceBookingModal] = useState<boolean>(false);
  const [serviceFormSuccess, setServiceFormSuccess] = useState<boolean>(false);

  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userNotes, setUserNotes] = useState('');
  const [preferredDate, setPreferredDate] = useState('');

  const handleOpenBooking = (service: CommunityService) => {
    setSelectedService(service);
    setServiceBookingModal(true);
    setServiceFormSuccess(false);
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServiceFormSuccess(true);
  };

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-5 h-5" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5" />;
      case 'MessageSquareText':
        return <MessageSquareText className="w-5 h-5" />;
      case 'Trophy':
        return <Trophy className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      default:
        return <ShoppingBag className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-16 bg-stone-100/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5 text-emerald-700" />
            <span>Serving from Cradle to Grave</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Community & Spiritual Services
          </h2>

          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Ayesha Siddiqa Mosque provides comprehensive support for every milestone in life, including Nikah, bereavement, family mediation, youth empowerment, and welfare.
          </p>
        </div>

        {/* 24/7 Janazah Support Urgent Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-red-950 via-stone-900 to-red-950 text-white p-6 sm:p-8 shadow-xl border border-red-800/60 mb-10 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-red-900/80 text-red-200 text-xs font-bold border border-red-700">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
                <span>24/7 Bereavement Hotline</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Funeral & Janazah Emergency Assistance
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                In the event of a death in your family, our dedicated Janazah team is on standby 24 hours a day to manage doctor certificates, Ghusl washing with female/male volunteers, Kafan, mortuary, Janazah prayer, and cemetery liaison.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <a
                href={`tel:${MOSQUE_INFO.emergencyFuneralPhone.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-transform transform active:scale-95"
              >
                <Phone className="w-4 h-4" />
                <span>Call Emergency: {MOSQUE_INFO.emergencyFuneralPhone}</span>
              </a>

              <button
                onClick={() => {
                  const janazah = COMMUNITY_SERVICES.find(s => s.id === 'janazah');
                  if (janazah) handleOpenBooking(janazah);
                }}
                className="w-full sm:w-auto px-4 py-3.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs border border-stone-700 cursor-pointer"
              >
                View Step-by-Step Guide
              </button>
            </div>
          </div>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMUNITY_SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="rounded-3xl bg-white border border-stone-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-emerald-500"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center group-hover:bg-emerald-800 group-hover:text-amber-300 transition-colors">
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="font-arabic text-sm text-stone-500 font-semibold">
                    {service.arabicTitle}
                  </span>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-stone-900 group-hover:text-emerald-800 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-stone-600 leading-relaxed mt-2 mb-4">
                  {service.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-1.5 mb-4">
                  {service.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Lead Person & Timing */}
                <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500 space-y-1">
                  <div><strong>Lead:</strong> {service.leadPerson}</div>
                  <div><strong>Availability:</strong> {service.timing}</div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-5 pt-3 border-t border-stone-100">
                <button
                  onClick={() => handleOpenBooking(service)}
                  className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-emerald-800 text-stone-100 group-hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book / Inquire for {service.title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Inquiries / Booking Modal */}
      {serviceBookingModal && selectedService && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setServiceBookingModal(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            {!serviceFormSuccess ? (
              <form onSubmit={handleServiceSubmit} className="space-y-4">
                <div className="pb-3 border-b border-stone-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      {getServiceIcon(selectedService.icon)}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                      {selectedService.title}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">
                    Direct Inquiry to {selectedService.leadPerson}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Your Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Tariq Mehmood"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="07123 456789"
                        value={userPhone}
                        onChange={(e) => setUserPhone(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="email@example.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Preferred Date / Timing</label>
                    <input
                      type="text"
                      placeholder="e.g. Next Saturday afternoon / Urgent"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1">Details & Specific Requirements</label>
                    <textarea
                      rows={3}
                      placeholder="Please mention any relevant details or questions..."
                      value={userNotes}
                      onChange={(e) => setUserNotes(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none resize-none"
                    ></textarea>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50 text-[11px] text-emerald-800 border border-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>Your request is kept strictly confidential and assigned immediately to the service director.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs shadow-md cursor-pointer transition-colors"
                >
                  Submit Service Request
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-stone-900">
                  Request Confirmed!
                </h3>
                <p className="text-xs text-stone-600">
                  JazakAllah Khair {userName}. Our service coordinator <strong>({selectedService.leadPerson})</strong> has received your message and will call you on <strong>{userPhone}</strong> shortly.
                </p>
                <button
                  onClick={() => setServiceBookingModal(false)}
                  className="w-full py-2.5 rounded-xl bg-emerald-800 text-white font-bold text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
