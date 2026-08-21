import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Navigation, 
  ExternalLink, 
  Copy, 
  Check, 
  Share2, 
  Compass, 
  Car,
  Clock
} from 'lucide-react';
import { MosqueLocationConfig } from '../types';
import { 
  DEFAULT_MOSQUE_LOCATION, 
  getStoredMosqueLocation, 
  getGoogleMapsLinks 
} from '../data/mosqueData';
import mosqueEntrancePhoto from '../assets/images/mosque_real_entrance_1787296901214.jpg';

export const LocationSection: React.FC = () => {
  const [locationConfig, setLocationConfig] = useState<MosqueLocationConfig>(DEFAULT_MOSQUE_LOCATION);
  const [copied, setCopied] = useState<boolean>(false);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);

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

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(locationConfig.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Ayesha Sadiqqa Mosque Location',
          text: `Ayesha Sadiqqa Mosque Location:\n${locationConfig.address}`,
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
    <section id="location" className="py-20 sm:py-24 bg-[#faf8f5] text-stone-900 relative scroll-mt-16 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300/80 text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-emerald-700" />
            <span>Visit Us</span>
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-bold text-stone-900 tracking-tight leading-tight">
            Location
          </h2>

          <p className="font-arabic text-emerald-800 text-lg font-semibold mt-1">
            چک نمبر 187، گلی نمبر 1، گگو گارڈن، گگو منڈی، ضلع وہاڑی، پنجاب
          </p>

          <p className="text-stone-600 text-base sm:text-lg mt-2 max-w-2xl mx-auto leading-relaxed">
            Conveniently located in Gaggoo Mandi, District Vehari, Punjab. Open daily 24/7 for 5 daily prayers and Jumu'ah.
          </p>
        </div>

        {/* Location Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Address Card & Primary Actions */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-lg space-y-5">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-900 text-amber-300 flex items-center justify-center shrink-0 shadow-md">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-stone-900">
                    Mosque Address
                  </h3>
                  <p className="text-xs text-stone-500 font-urdu">
                    جامع مسجد عائشہ صدیقہؓ
                  </p>
                </div>
              </div>

              {/* Exact Address Box */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-stone-800 text-sm leading-relaxed space-y-1.5">
                <div className="font-semibold text-emerald-950">
                  {locationConfig.address}
                </div>
                <div className="font-urdu text-xs text-stone-500 leading-relaxed pt-1 border-t border-stone-200">
                  {locationConfig.urduAddress}
                </div>
              </div>

              {/* Landmark & Visiting Hours */}
              <div className="space-y-2.5 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>Landmark:</strong> Near Gaggoo Garden Main Street</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>Visiting:</strong> Open 24/7 for all 5 prayers & visitors</span>
                </div>
              </div>

              {/* Prominent Action Buttons */}
              <div className="space-y-3 pt-2">
                {/* Prominent Get Directions Button */}
                <a
                  id="prominent-get-directions-btn"
                  href={links.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2.5 transition-all transform active:scale-98 cursor-pointer"
                >
                  <Navigation className="w-5 h-5 text-amber-300" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </a>

                {/* Secondary Copy & Share Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleCopyAddress}
                    className="py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-stone-200"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-stone-500" />}
                    <span>{copied ? 'Copied!' : 'Copy Address'}</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-stone-200"
                  >
                    <Share2 className="w-4 h-4 text-stone-500" />
                    <span>Share Location</span>
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Google Maps Interactive Embed (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-stone-200/90 shadow-lg overflow-hidden flex flex-col">
              
              <div className="p-4 bg-emerald-950 text-white flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span>Gaggoo Mandi, District Vehari, Punjab, Pakistan</span>
                </div>
                <a
                  href={links.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-amber-300 hover:text-amber-200 underline font-medium"
                >
                  Open in Maps App ↗
                </a>
              </div>

              {/* Map iFrame */}
              <div className="relative w-full h-80 sm:h-96 bg-stone-200">
                {!mapLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 text-stone-500 text-xs gap-2">
                    <MapPin className="w-8 h-8 text-emerald-700 animate-bounce" />
                    <span>Loading interactive map...</span>
                  </div>
                )}
                <iframe
                  title="Ayesha Sadiqqa Mosque Location Map"
                  src={links.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  className="w-full h-full"
                />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
