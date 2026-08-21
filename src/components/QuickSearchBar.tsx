import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Heart, 
  Calendar, 
  Compass, 
  ShieldAlert,
  ChevronRight,
  Filter,
  CheckCircle,
  Building2
} from 'lucide-react';
import { SearchResultItem } from './GlobalSearch';
import { 
  INITIAL_PRAYER_TIMES, 
  COMMUNITY_SERVICES, 
  DONATION_CAUSES, 
  MOSQUE_EVENTS,
  MOSQUE_INFO
} from '../data/mosqueData';

interface QuickSearchBarProps {
  onOpenFullSearch: (initialQuery?: string) => void;
  onNavigate: (sectionId: string, itemId?: string) => void;
}

export const QuickSearchBar: React.FC<QuickSearchBarProps> = ({
  onOpenFullSearch,
  onNavigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Quick suggestions
  const trendingTags = [
    { label: 'Masjid Gallery', query: 'Gallery' },
    { label: 'Mosque Location', query: 'Location' },
    { label: 'Gaggoo Mandi', query: 'Gaggoo' },
    { label: 'Fajr & Maghrib', query: 'Fajr' },
    { label: 'Janazah 24/7', query: 'Janazah' },
    { label: 'Zakat 2.5%', query: 'Zakat' },
    { label: 'Tasbeeh Counter', query: 'Tasbeeh' },
  ];

  // Quick items search
  const quickItems = [
    // Masjid Gallery
    {
      id: 'masjid-gallery',
      title: 'Masjid Gallery & Mosque Photos',
      category: 'gallery',
      categoryLabel: 'Masjid Gallery',
      subtitle: 'Beautiful moments and memories of Ayesha Siddiqa Mosque',
      details: 'Original authentic photos of red-brick entrance, minaret, clean wudu, ornate mihrab and prayer hall.',
      target: 'gallery',
      icon: 'Images'
    },
    // Mosque Location
    {
      id: 'mosque-location',
      title: 'Mosque Location & Google Maps Directions',
      category: 'location',
      categoryLabel: 'Find Us / Location',
      subtitle: 'Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi',
      details: 'Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, District Vehari, Punjab, Pakistan. Click to view on map and get directions.',
      target: 'location',
      icon: 'MapPin'
    },
    // Prayer
    ...INITIAL_PRAYER_TIMES.map(p => ({
      id: `prayer-${p.id}`,
      title: `${p.name} Prayer`,
      category: 'prayer',
      categoryLabel: 'Prayer Times',
      subtitle: `Adhan: ${p.adhan} | Iqamah: ${p.iqamah}`,
      details: p.benefit,
      target: 'prayer-times',
      icon: 'Clock'
    })),
    // Facilities
    ...MOSQUE_INFO.facilities.map((f, idx) => ({
      id: `facility-${idx}`,
      title: f.title,
      category: 'facility',
      categoryLabel: 'Facilities',
      subtitle: `Ayesha Siddiqa Mosque (${MOSQUE_INFO.capacity})`,
      details: f.desc,
      target: 'about-mosque',
      icon: 'Building2'
    })),
    // Services
    ...COMMUNITY_SERVICES.map(s => ({
      id: `service-${s.id}`,
      title: s.title,
      category: 'service',
      categoryLabel: 'Services & Janazah',
      subtitle: s.timing,
      details: s.description,
      target: 'services',
      icon: s.id === 'janazah' ? 'ShieldAlert' : 'Heart'
    })),
    // Donations
    ...DONATION_CAUSES.map(d => ({
      id: `donation-${d.id}`,
      title: d.title,
      category: 'donation',
      categoryLabel: 'Zakat & Donations',
      subtitle: `Target: £${d.targetAmount.toLocaleString()} • Raised: £${d.raisedAmount.toLocaleString()}`,
      details: d.description,
      target: 'zakat-donate',
      icon: 'Heart'
    })),
    // Events
    ...MOSQUE_EVENTS.map(e => ({
      id: `event-${e.id}`,
      title: e.title,
      category: 'event',
      categoryLabel: 'Mosque Events',
      subtitle: `${e.date} • ${e.speaker}`,
      details: e.description,
      target: 'events',
      icon: 'Calendar'
    })),
    // Tools
    {
      id: 'tool-tasbeeh',
      title: 'Digital Tasbeeh & Dhikr Counter',
      category: 'tools',
      categoryLabel: 'Islamic Tools',
      subtitle: 'Sunnah Azkar with target counts & vibration feedback',
      details: 'SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah counters',
      target: 'tools',
      icon: 'Compass'
    },
    {
      id: 'tool-qibla',
      title: 'Qibla Direction & Kaaba Compass Finder',
      category: 'tools',
      categoryLabel: 'Islamic Tools',
      subtitle: 'Accurate degree heading and compass for prayer direction',
      details: 'Find exact direction towards Holy Kaaba in Makkah',
      target: 'tools',
      icon: 'Compass'
    },
    {
      id: 'tool-zakat',
      title: 'Live 2.5% Zakat-ul-Maal Calculator',
      category: 'tools',
      categoryLabel: 'Islamic Tools',
      subtitle: 'Instant Nisab gold/silver calculation with debt deductions',
      details: 'Calculate your exact Zakat obligation in seconds',
      target: 'zakat-donate',
      icon: 'Heart'
    }
  ];

  const filteredQuickResults = quickItems.filter(item => {
    if (activeCategory !== 'all' && item.category !== activeCategory) {
      return false;
    }
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(term) ||
      item.subtitle.toLowerCase().includes(term) ||
      item.details.toLowerCase().includes(term) ||
      item.categoryLabel.toLowerCase().includes(term)
    );
  }).slice(0, 6);

  const handleSelect = (target: string, id: string) => {
    setIsDropdownOpen(false);
    onNavigate(target, id);
  };

  const handleTagClick = (query: string) => {
    setSearchTerm(query);
    setIsDropdownOpen(true);
    onOpenFullSearch(query);
  };

  return (
    <div ref={containerRef} id="quick-search-bar-container" className="w-full max-w-3xl mx-auto relative z-30 my-6">
      {/* Search Input Box */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/50 via-emerald-500/50 to-amber-500/50 rounded-2xl blur-sm opacity-50 group-hover:opacity-100 transition duration-300"></div>

        <div className="relative flex items-center bg-stone-900/95 border border-emerald-500/40 rounded-2xl shadow-xl backdrop-blur-md overflow-hidden p-1.5 sm:p-2">
          <div className="pl-3 pr-2 text-amber-400 flex items-center justify-center">
            <Search className="w-5 h-5" />
          </div>

          <input
            id="hero-quick-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setIsDropdownOpen(true);
            }}
            onFocus={() => setIsDropdownOpen(true)}
            placeholder="Filter mosque content: Prayer times, courses, janazah, zakat, events..."
            className="flex-1 bg-transparent text-stone-100 placeholder-stone-400 text-sm sm:text-base px-2 py-2 focus:outline-none font-medium"
          />

          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-stone-400 hover:text-stone-200 mr-1"
              title="Clear text"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            id="hero-open-full-search-btn"
            onClick={() => onOpenFullSearch(searchTerm)}
            className="px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all shadow-md cursor-pointer shrink-0"
          >
            <span>Search</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Search Tag Pills */}
      <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
        <span className="text-stone-300/80 font-medium whitespace-nowrap flex items-center gap-1 text-[11px]">
          <Sparkles className="w-3 h-3 text-amber-400" />
          Filter by topic:
        </span>
        {trendingTags.map((tag) => (
          <button
            key={tag.label}
            onClick={() => handleTagClick(tag.query)}
            className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/50 hover:border-amber-400/60 text-stone-200 hover:text-amber-300 text-[11px] whitespace-nowrap transition-all cursor-pointer shadow-sm"
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Live Dropdown Filter Results Preview */}
      {isDropdownOpen && (
        <div
          id="quick-search-dropdown"
          className="absolute left-0 right-0 top-full mt-2 bg-stone-900/98 border border-emerald-700/60 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl z-50 text-stone-100 max-h-[380px] flex flex-col animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {/* Category tabs */}
          <div className="p-2 bg-stone-950 border-b border-stone-800 flex items-center gap-1 overflow-x-auto text-[11px]">
            {[
              { id: 'all', label: 'All' },
              { id: 'prayer', label: 'Prayers' },
              { id: 'facility', label: 'Facilities' },
              { id: 'service', label: 'Services' },
              { id: 'donation', label: 'Zakat' },
              { id: 'event', label: 'Events' },
              { id: 'tools', label: 'Tools' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-emerald-800 text-amber-300'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Results list */}
          <div className="overflow-y-auto p-2 space-y-1 divide-y divide-stone-800/40">
            {filteredQuickResults.length === 0 ? (
              <div className="py-6 text-center text-xs text-stone-400">
                No items match "{searchTerm}".
                <button
                  onClick={() => onOpenFullSearch(searchTerm)}
                  className="block mx-auto mt-2 text-amber-400 hover:underline font-semibold"
                >
                  Open Full Search Dialog
                </button>
              </div>
            ) : (
              filteredQuickResults.map(item => (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item.target, item.id)}
                  className="p-2.5 rounded-xl hover:bg-emerald-950/60 cursor-pointer transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-900/80 text-emerald-300 font-medium">
                        {item.categoryLabel}
                      </span>
                      <h5 className="text-xs sm:text-sm font-semibold text-stone-100 group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h5>
                    </div>
                    <p className="text-[11px] text-stone-300 font-medium">{item.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-1 text-emerald-400 text-xs font-medium shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <span>View</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Dropdown footer */}
          <div className="p-2 bg-stone-950/80 border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-400">
            <span>Showing top {filteredQuickResults.length} matches</span>
            <button
              onClick={() => onOpenFullSearch(searchTerm)}
              className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 hover:underline"
            >
              <span>View all matching results in full search</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
