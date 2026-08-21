import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Navigation, 
  ExternalLink, 
  Copy, 
  Check, 
  Phone, 
  Mail, 
  Clock, 
  Car, 
  Accessibility, 
  ShieldCheck, 
  Sliders, 
  Sparkles, 
  Compass, 
  Share2, 
  MessageCircle,
  Building2
} from 'lucide-react';
import { MosqueLocationConfig } from '../types';
import { 
  DEFAULT_MOSQUE_LOCATION, 
  getStoredMosqueLocation, 
  getGoogleMapsLinks 
} from '../data/mosqueData';
import { AdminLocationModal } from './AdminLocationModal';
import mosqueEntrancePhoto from '../assets/images/mosque_real_entrance_1787296901214.jpg';

interface LocationAndContactSectionProps {
  onOpenAskImam?: () => void;
}

export const LocationAndContactSection: React.FC<LocationAndContactSectionProps> = ({
  onOpenAskImam,
}) => {
  const [locationConfig, setLocationConfig] = useState<MosqueLocationConfig>(DEFAULT_MOSQUE_LOCATION);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);

  // Sync with localStorage on load and when updated anywhere
  useEffect(() => {
    const update = () => {
      setLocationConfig(getStoredMosqueLocation());
    };
    update();

    window.addEventListener('mosque_location_updated', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('mosque_location_updated', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  const links = getGoogleMapsLinks(locationConfig);

  const handleCopyAddress = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(locationConfig.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Ayesha Siddiqa Mosque Location',
          text: `Masjid Ayesha Siddiqa Location:\n${locationConfig.address}`,
          url: links.searchUrl,
        });
      } catch (err) {
        console.log('Share canceled or error:', err);
      }
    } else {
      navigator.clipboard.writeText(`${locationConfig.address}\n${links.searchUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="location" className="py-16 sm:py-20 bg-stone-100 text-stone-900 relative">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-radial-gradient from-emerald-50/50 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 text-xs font-bold border border-emerald-300 shadow-sm mb-3">
            <MapPin className="w-3.5 h-3.5 text-emerald-700 animate-bounce" />
            <span>مقامِ مسجد • Find Us & Visit Us</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900">
            Mosque Location & Directions
          </h2>

          <p className="font-arabic text-base sm:text-lg text-emerald-800 font-semibold mt-1">
            چک نمبر 187، گلی نمبر 1، گگو گارڈن، گگو منڈی، ضلع وہاڑی
          </p>

          <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Located in Gaggoo Mandi, District Vehari, Punjab. Open daily 24/7 for 5 congregational prayers, Jummah, and community visits.
          </p>
        </div>

        {/* Main Location Content Box: Left Details, Right Embedded Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left Column: Address Card, Visiting Details & CTA Buttons (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Primary Address & Navigation Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-emerald-900/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-950 text-amber-300 flex items-center justify-center shadow-md">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-stone-900">
                      Ayesha Siddiqa Mosque
                    </h3>
                    <p className="text-xs text-emerald-700 font-semibold">
                      Gaggoo Mandi, District Vehari
                    </p>
                  </div>
                </div>

                {/* Admin edit button */}
                <button
                  type="button"
                  onClick={() => setIsAdminOpen(true)}
                  className="px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 text-xs font-semibold border border-stone-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Admin Location & GPS Editor"
                >
                  <Sliders className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="hidden sm:inline">Admin Edit</span>
                </button>
              </div>

              {/* Clickable Full Address Box */}
              <div className="mb-5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-stone-600 block mb-1.5">
                  Official Mosque Address:
                </label>

                <a
                  href={links.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-4 rounded-2xl bg-stone-50 hover:bg-emerald-50/80 border border-stone-200 hover:border-emerald-500 transition-all cursor-pointer shadow-sm hover:shadow"
                  title="Click to open this exact location in Google Maps"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm font-semibold text-stone-900 leading-snug group-hover:text-emerald-950">
                        {locationConfig.address}
                      </p>
                      {locationConfig.urduAddress && (
                        <p className="font-arabic text-xs sm:text-sm text-emerald-800 font-medium leading-relaxed" dir="rtl">
                          {locationConfig.urduAddress}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-stone-200/80 flex items-center justify-between text-[11px] text-emerald-700 font-semibold">
                    <span className="flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" />
                      <span>Click to view in Google Maps</span>
                    </span>
                    <span className="text-stone-500 group-hover:text-emerald-800">
                      Gaggoo Garden, Punjab
                    </span>
                  </div>
                </a>

                {/* Copy address & share quick actions */}
                <div className="flex items-center gap-2 mt-2.5">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="flex-1 py-2 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold border border-stone-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Address Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-stone-500" />
                        <span>Copy Full Address</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="py-2 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold border border-stone-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Share Location Link"
                  >
                    <Share2 className="w-3.5 h-3.5 text-stone-500" />
                    <span>Share</span>
                  </button>
                </div>
              </div>

              {/* Primary Directions & Google Maps Action Buttons */}
              <div className="space-y-2.5 pt-2 border-t border-stone-100">
                {/* 1. GET DIRECTIONS BUTTON */}
                <a
                  id="get-directions-btn"
                  href={links.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 hover:from-emerald-600 hover:to-emerald-800 text-white font-bold text-sm shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2.5 transition-all cursor-pointer transform hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4 text-amber-300 fill-amber-300" />
                  <span>Get Directions in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                {/* 2. OPEN IN GOOGLE MAPS BUTTON */}
                <a
                  id="open-in-google-maps-btn"
                  href={links.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MapPin className="w-4 h-4 fill-stone-950" />
                  <span>Open in Google Maps (App / Web)</span>
                </a>
              </div>

              {/* Landmark info */}
              {locationConfig.landmark && (
                <div className="mt-4 p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-950 text-xs flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Landmark Guide:</span> {locationConfig.landmark}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Visiting Information Card */}
            <div className="p-5 rounded-3xl bg-white border border-stone-200 shadow-md space-y-3">
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-stone-500">
                Visitor & Worshipper Guidelines
              </h4>

              <div className="space-y-2.5 text-xs text-stone-700">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900">Visiting Hours:</span>{' '}
                    {locationConfig.visitingHours || 'Open daily 24/7 for 5 daily prayers & Tahajjud.'}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Car className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900">Parking:</span>{' '}
                    Spacious motorcycle and car parking available in front of the mosque and along Street No. 1.
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Accessibility className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-stone-900">Accessibility:</span>{' '}
                    Step-free main entrance and ground-floor wudu facilities for elderly worshippers.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Embedded Google Maps + Preview (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-900/30 bg-stone-900 group">
              {/* Map Floating Top Header Bar */}
              <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
                <div className="pointer-events-auto px-3.5 py-1.5 rounded-xl bg-stone-900/90 backdrop-blur-md border border-stone-700 text-xs font-semibold text-white shadow-lg flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Ayesha Siddiqa Mosque</span>
                  <span className="text-amber-300 hidden sm:inline">• Gaggoo Mandi</span>
                </div>

                <a
                  href={links.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-300" />
                  <span>Directions</span>
                </a>
              </div>

              {/* Google Maps Responsive Embed Frame */}
              <div className="relative w-full h-[360px] sm:h-[440px] md:h-[500px] bg-stone-800">
                <iframe
                  title="Ayesha Siddiqa Mosque Google Maps Location"
                  src={links.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  className="w-full h-full grayscale-[15%] contrast-105"
                />

                {/* Loading Placeholder */}
                {!mapLoaded && (
                  <div className="absolute inset-0 bg-stone-900 flex flex-col items-center justify-center gap-3 text-stone-400">
                    <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs">Loading Google Maps...</span>
                  </div>
                )}
              </div>

              {/* Bottom Interactive Strip over Map */}
              <div className="p-4 bg-stone-950 text-stone-300 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-stone-300 line-clamp-1">
                    Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, Vehari
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <a
                    href={links.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white text-xs font-semibold border border-stone-700 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                    <span>View Larger Map</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Visual Photo Banner of the Mosque Entrance */}
            <div className="p-4 sm:p-5 rounded-3xl bg-emerald-950 text-stone-200 border border-emerald-800/80 shadow-lg flex flex-col sm:flex-row items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-amber-400/50 shadow-md">
                <img
                  src={mosqueEntrancePhoto}
                  alt="Ayesha Siddiqa Mosque Real Entrance"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1 text-center sm:text-left flex-1">
                <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                  Authentic Mosque Facade
                </div>
                <h4 className="font-display font-bold text-sm sm:text-base text-white">
                  Look for the Red-Brick Arch & Green Flag
                </h4>
                <p className="text-xs text-stone-300">
                  The mosque is easily recognizable by its authentic red-brick gateway with the "عائشہ صدیقہ مسجد" stone plaque.
                </p>
              </div>
              <a
                href={links.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow transition-all cursor-pointer"
              >
                Navigate Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Settings Modal */}
      <AdminLocationModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onLocationSaved={(newConfig) => setLocationConfig(newConfig)}
      />
    </section>
  );
};
