import React, { useState, useEffect } from 'react';
import { 
  X, 
  MapPin, 
  Save, 
  RotateCcw, 
  ExternalLink, 
  Compass, 
  Navigation, 
  Info, 
  CheckCircle2, 
  Sliders, 
  Phone, 
  Mail,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { MosqueLocationConfig } from '../types';
import { 
  DEFAULT_MOSQUE_LOCATION, 
  getStoredMosqueLocation, 
  saveStoredMosqueLocation, 
  getGoogleMapsLinks 
} from '../data/mosqueData';

interface AdminLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLocationSaved?: (newConfig: MosqueLocationConfig) => void;
}

export const AdminLocationModal: React.FC<AdminLocationModalProps> = ({
  isOpen,
  onClose,
  onLocationSaved,
}) => {
  const [config, setConfig] = useState<MosqueLocationConfig>(DEFAULT_MOSQUE_LOCATION);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'address' | 'coordinates' | 'contact'>('address');

  useEffect(() => {
    if (isOpen) {
      const current = getStoredMosqueLocation();
      setConfig(current);
      setSavedSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (field: keyof MosqueLocationConfig, value: any) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveStoredMosqueLocation(config);
    setSavedSuccess(true);
    if (onLocationSaved) {
      onLocationSaved(config);
    }
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleResetToDefault = () => {
    if (window.confirm('Reset mosque address and location settings back to default Gaggoo Mandi, District Vehari?')) {
      setConfig(DEFAULT_MOSQUE_LOCATION);
      saveStoredMosqueLocation(DEFAULT_MOSQUE_LOCATION);
      if (onLocationSaved) {
        onLocationSaved(DEFAULT_MOSQUE_LOCATION);
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 1500);
    }
  };

  const links = getGoogleMapsLinks(config);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-stone-900 border border-emerald-700/60 rounded-3xl shadow-2xl overflow-hidden text-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-950 via-stone-900 to-emerald-950 border-b border-emerald-800/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-800/80 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-md">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">Admin Control</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-900 text-emerald-200 border border-emerald-700 font-medium">
                  Live Sync
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                Mosque Location & Map Settings
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-800 bg-stone-950/50 px-4 sm:px-6 pt-3 gap-2 text-xs font-semibold overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('address')}
            className={`pb-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'address'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Address & Details</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('coordinates')}
            className={`pb-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'coordinates'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>GPS Latitude & Longitude</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`pb-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'contact'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Phone & Contact</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-5 sm:p-6 space-y-4">
          {savedSuccess && (
            <div className="p-3.5 rounded-2xl bg-emerald-900/90 border border-emerald-500 text-emerald-100 flex items-center gap-2.5 text-xs sm:text-sm animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0" />
              <span>Location settings successfully updated! Mosque address & map updated across the website.</span>
            </div>
          )}

          {/* Tab 1: Address & Details */}
          {activeTab === 'address' && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Full Mosque Address (English) *
                </label>
                <textarea
                  rows={2}
                  value={config.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  required
                  placeholder="e.g. Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, District Vehari, Punjab, Pakistan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400 leading-relaxed font-sans"
                />
                <p className="text-[11px] text-stone-400 mt-1">
                  This exact address is used for Google Maps search, directions, and on-page display.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Urdu Address (اردو پتہ)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={config.urduAddress || ''}
                  onChange={(e) => handleChange('urduAddress', e.target.value)}
                  placeholder="چک نمبر 187، گلی نمبر 1، گگو گارڈن، گگو منڈی، ضلع وہاڑی، پنجاب، پاکستان"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-amber-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 font-arabic"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    City / Town
                  </label>
                  <input
                    type="text"
                    value={config.city}
                    onChange={(e) => handleChange('city', e.target.value)}
                    placeholder="Gaggoo Mandi"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    District & Province
                  </label>
                  <input
                    type="text"
                    value={config.district}
                    onChange={(e) => handleChange('district', e.target.value)}
                    placeholder="District Vehari, Punjab"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Prominent Landmark / Street Note
                </label>
                <input
                  type="text"
                  value={config.landmark || ''}
                  onChange={(e) => handleChange('landmark', e.target.value)}
                  placeholder="e.g. Near Gaggoo Garden Main Gate, Chak 187"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          )}

          {/* Tab 2: GPS Coordinates */}
          {activeTab === 'coordinates' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold mb-0.5">GPS Coordinates (Optional):</strong>
                  If you have the exact pin coordinates from your phone GPS, you can enter them here. Otherwise, Google Maps uses the exact address text automatically.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Latitude (e.g., 30.223456)
                  </label>
                  <input
                    type="text"
                    value={config.latitude || ''}
                    onChange={(e) => handleChange('latitude', e.target.value)}
                    placeholder="Optional (e.g. 30.2241)"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Longitude (e.g., 72.823456)
                  </label>
                  <input
                    type="text"
                    value={config.longitude || ''}
                    onChange={(e) => handleChange('longitude', e.target.value)}
                    placeholder="Optional (e.g. 72.8214)"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-950 border border-stone-800">
                <input
                  type="checkbox"
                  id="useCoordsCheckbox"
                  checked={Boolean(config.useCoordinatesForMaps && config.latitude && config.longitude)}
                  onChange={(e) => handleChange('useCoordinatesForMaps', e.target.checked)}
                  disabled={!config.latitude || !config.longitude}
                  className="w-4 h-4 rounded text-emerald-600 bg-stone-900 border-stone-700 cursor-pointer disabled:opacity-40"
                />
                <label 
                  htmlFor="useCoordsCheckbox" 
                  className={`text-xs select-none cursor-pointer ${
                    (!config.latitude || !config.longitude) ? 'text-stone-500' : 'text-stone-200'
                  }`}
                >
                  Prioritize Latitude & Longitude coordinates over address for navigation link
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Custom Google Maps Share / Place URL (Optional)
                </label>
                <input
                  type="url"
                  value={config.customGoogleMapsUrl || ''}
                  onChange={(e) => handleChange('customGoogleMapsUrl', e.target.value)}
                  placeholder="https://maps.app.goo.gl/..."
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400 font-mono text-[11px]"
                />
                <p className="text-[10px] text-stone-400 mt-1">
                  If your mosque already has a Google Business profile short link (e.g. maps.app.goo.gl), paste it here.
                </p>
              </div>
            </div>
          )}

          {/* Tab 3: Contact & Visiting Hours */}
          {activeTab === 'contact' && (
            <div className="space-y-3 animate-fadeIn">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    Mosque Contact Phone
                  </label>
                  <input
                    type="text"
                    value={config.phone || ''}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+92 300 1234567"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">
                    WhatsApp Helpline
                  </label>
                  <input
                    type="text"
                    value={config.whatsappPhone || ''}
                    onChange={(e) => handleChange('whatsappPhone', e.target.value)}
                    placeholder="+92 300 1234567"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={config.email || ''}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="info@ayeshasiddiqamosque.org"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Visiting & Prayer Timings Notice
                </label>
                <input
                  type="text"
                  value={config.visitingHours || ''}
                  onChange={(e) => handleChange('visitingHours', e.target.value)}
                  placeholder="Open daily 24/7 for 5 daily prayers, Tahajjud & Dars"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          )}

          {/* Quick Preview Links Box */}
          <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 flex items-center justify-between">
              <span>Google Maps Integration Test:</span>
              <span className="text-amber-400">Live Destination Preview</span>
            </div>
            
            <p className="text-xs text-stone-300 font-mono break-all bg-stone-900 p-2 rounded-lg border border-stone-800">
              {links.destinationQuery}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={links.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-amber-300" />
                <span>Test "Get Directions"</span>
                <ExternalLink className="w-3 h-3 text-stone-400" />
              </a>

              <a
                href={links.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Test "Open in Google Maps"</span>
                <ExternalLink className="w-3 h-3 text-stone-400" />
              </a>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetToDefault}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Default</span>
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 text-xs font-bold shadow-lg shadow-amber-950/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Location</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
