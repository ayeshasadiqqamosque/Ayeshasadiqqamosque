import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Clock,
  GraduationCap,
  Heart,
  Calendar,
  Compass,
  MessageSquareText,
  Building2,
  Phone,
  ShieldAlert,
  BookOpen,
  Sparkles,
  Tag,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Filter
} from 'lucide-react';
import {
  MOSQUE_INFO,
  INITIAL_PRAYER_TIMES,
  JUMMAH_SCHEDULES,
  MAKTAB_COURSES,
  COMMUNITY_SERVICES,
  DONATION_CAUSES,
  MOSQUE_EVENTS,
  TASBEEH_AZKAR
} from '../data/mosqueData';

export interface SearchResultItem {
  id: string;
  title: string;
  category: 'prayer' | 'madrasah' | 'service' | 'event' | 'donation' | 'tools' | 'facility' | 'general';
  categoryLabel: string;
  subtitle?: string;
  description: string;
  tags: string[];
  targetSectionId: string;
  badge?: string;
  actionText?: string;
  iconType: string;
  highlightDetails?: string;
}

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string, itemId?: string) => void;
  initialQuery?: string;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  isOpen,
  onClose,
  onNavigate,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync initial query if updated
  useEffect(() => {
    if (isOpen) {
      if (initialQuery) setQuery(initialQuery);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, initialQuery]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Generate complete searchable knowledge base
  const searchableData: SearchResultItem[] = useMemo(() => {
    const items: SearchResultItem[] = [];

    // 1. Prayer Times
    INITIAL_PRAYER_TIMES.forEach((p) => {
      items.push({
        id: `prayer-${p.id}`,
        title: `${p.name} Prayer (${p.urdu} / ${p.arabic})`,
        category: 'prayer',
        categoryLabel: 'Prayer Times',
        subtitle: `Adhan: ${p.adhan} • Iqamah: ${p.iqamah}`,
        description: `Daily congregational prayer timing. ${p.benefit}`,
        tags: [p.name.toLowerCase(), p.arabic, p.urdu, 'namaz', 'salah', 'adhan', 'iqamah', 'prayer', 'jamaat'],
        targetSectionId: 'prayer-times',
        badge: `Iqamah: ${p.iqamah}`,
        actionText: 'View Prayer Table',
        iconType: 'Clock',
        highlightDetails: `Adhan: ${p.adhan} | Iqamah: ${p.iqamah}`
      });
    });

    // Jummah shifts
    JUMMAH_SCHEDULES.forEach((j) => {
      items.push({
        id: `jummah-shift-${j.shift}`,
        title: `Friday Jummah Prayer - Shift ${j.shift}`,
        category: 'prayer',
        categoryLabel: 'Prayer Times',
        subtitle: `Khutbah: ${j.khutbahTime} • Salat: ${j.salatTime} • Khateeb: ${j.khateeb}`,
        description: `${j.title}. Conducted in ${j.language}. Held in ${j.hall}.`,
        tags: ['jummah', 'friday', 'khutbah', 'bayan', 'juma', 'shift', j.khateeb.toLowerCase()],
        targetSectionId: 'prayer-times',
        badge: `Shift ${j.shift}`,
        actionText: 'View Jummah Schedule',
        iconType: 'Clock',
      });
    });

    // 2. Community Services & Janazah
    COMMUNITY_SERVICES.forEach((s) => {
      items.push({
        id: `service-${s.id}`,
        title: s.title,
        category: 'service',
        categoryLabel: 'Services & Support',
        subtitle: `${s.leadPerson} • ${s.timing}`,
        description: `${s.description} Features: ${s.keyFeatures.join(', ')}.`,
        tags: [s.title.toLowerCase(), s.arabicTitle, 'service', 'janazah', 'nikah', 'marriage', 'funeral', 'fatawa', 'counseling', 'youth', 'foodbank', 'sisters'],
        targetSectionId: 'services',
        badge: s.id === 'janazah' ? '24/7 Hotline' : 'Available',
        actionText: s.id === 'janazah' ? 'Janazah Assistance' : 'View Service Details',
        iconType: s.id === 'janazah' ? 'ShieldAlert' : 'Heart',
        highlightDetails: s.emergencyPhone ? `Emergency Line: ${s.emergencyPhone}` : `Contact: ${s.contactEmail}`
      });
    });

    // 4. Donation Causes & Zakat
    DONATION_CAUSES.forEach((d) => {
      items.push({
        id: `donation-${d.id}`,
        title: d.title,
        category: 'donation',
        categoryLabel: 'Zakat & Donations',
        subtitle: `Target: £${d.targetAmount.toLocaleString()} • Raised: £${d.raisedAmount.toLocaleString()} (${Math.round((d.raisedAmount / d.targetAmount) * 100)}%)`,
        description: `${d.description} ${d.urduTitle}`,
        tags: [d.title.toLowerCase(), d.urduTitle, 'donation', 'donate', 'zakat', 'sadaqah', 'solar', 'maktab', 'orphan', 'foodbank', 'funeral fund', 'lillah'],
        targetSectionId: 'zakat-donate',
        badge: d.badge || 'Active Cause',
        actionText: 'Donate Sadaqah / Zakat',
        iconType: 'Heart',
        highlightDetails: `Raised: £${d.raisedAmount.toLocaleString()} of £${d.targetAmount.toLocaleString()}`
      });
    });

    // 5. Mosque Events & Halaqahs
    MOSQUE_EVENTS.forEach((e) => {
      items.push({
        id: `event-${e.id}`,
        title: e.title,
        category: 'event',
        categoryLabel: 'Upcoming Events',
        subtitle: `${e.date} • ${e.time} • Speaker: ${e.speaker}`,
        description: `${e.description} Location: ${e.location}. Seats booked: ${e.bookedSeats}/${e.totalSeats}.`,
        tags: [e.title.toLowerCase(), e.speaker.toLowerCase(), 'event', 'lecture', 'bayan', 'seerah', 'workshop', 'qiyam', 'retreat', 'sisters'],
        targetSectionId: 'events',
        badge: e.featured ? 'Featured Event' : 'Free Entry',
        actionText: 'Reserve Free Seat',
        iconType: 'Calendar',
        highlightDetails: `${e.date} | ${e.time}`
      });
    });

    // 6. Islamic Tools (Tasbeeh, Qibla, Azkar, Zakat Calculator)
    items.push({
      id: 'tool-zakat-calculator',
      title: 'Interactive Zakat-ul-Maal Calculator (Gold & Silver Nisab)',
      category: 'tools',
      categoryLabel: 'Islamic Tools',
      subtitle: 'Live automatic 2.5% calculation on savings, gold, silver, cash & business assets',
      description: 'Accurately determine your exact Zakat liability based on current Nisab threshold with custom exemptions for debts and living expenses.',
      tags: ['zakat', 'calculator', 'nisab', 'gold', 'silver', '2.5%', 'maal', 'wealth', 'tax', 'calculate'],
      targetSectionId: 'zakat-donate',
      badge: 'Live Tool',
      actionText: 'Open Zakat Calculator',
      iconType: 'Heart',
    });

    items.push({
      id: 'tool-digital-tasbeeh',
      title: 'Digital Dhikr & Tasbeeh Counter',
      category: 'tools',
      categoryLabel: 'Islamic Tools',
      subtitle: 'Interactive counter with vibration feedback, preset Sunnah Azkar & Virtues',
      description: 'Perform SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, and Durood Shareef with automated lap counts and spiritual benefits.',
      tags: ['tasbeeh', 'dhikr', 'zikr', 'counter', 'subhanallah', 'alhamdulillah', 'allahuakbar', 'astaghfirullah', 'durood', 'azkar', 'beads'],
      targetSectionId: 'tools',
      badge: 'Interactive',
      actionText: 'Open Tasbeeh Counter',
      iconType: 'Sparkles',
    });

    items.push({
      id: 'tool-qibla-finder',
      title: 'Qibla Direction & Kaaba Compass Finder',
      category: 'tools',
      categoryLabel: 'Islamic Tools',
      subtitle: 'Find exact degree heading (119° ESE from London) toward Makkah Al-Mukarramah',
      description: 'Compass guidance to align your prayer direction with visual needle, degree angles, and distance calculation to the Holy Kaaba.',
      tags: ['qibla', 'compass', 'direction', 'kaaba', 'makkah', 'mecca', 'heading', 'prayer direction'],
      targetSectionId: 'tools',
      badge: 'Compass Tool',
      actionText: 'Find Qibla Direction',
      iconType: 'Compass',
    });

    // 7. Facilities
    MOSQUE_INFO.facilities.forEach((f, idx) => {
      items.push({
        id: `facility-${idx}`,
        title: f.title,
        category: 'facility',
        categoryLabel: 'Mosque Facilities',
        subtitle: `Ayesha Siddiqa Mosque (${MOSQUE_INFO.capacity})`,
        description: f.desc,
        tags: [f.title.toLowerCase(), 'facility', 'wudu', 'ablution', 'hall', 'sisters', 'library', 'parking', 'lift', 'elevator', 'wheelchair', 'kitchen', 'mortuary'],
        targetSectionId: 'about-mosque',
        badge: 'Mosque Facility',
        actionText: 'View Facilities',
        iconType: 'Building2',
      });
    });

    // 8. Masjid Gallery & Authentic Photographs
    items.push({
      id: 'masjid-gallery-photos',
      title: 'Masjid Gallery – Authentic Mosque Photographs & Slideshow',
      category: 'facility',
      categoryLabel: 'Masjid Gallery',
      subtitle: 'Beautiful moments and memories of Ayesha Siddiqa Mosque',
      description: 'Explore authentic photos of our red-brick entrance, minaret, clean wudu khana, ornate Mihrab with wooden Minbar, and main prayer hall with congregational rows.',
      tags: ['gallery', 'photos', 'pictures', 'slideshow', 'tasweer', 'tasveer', 'images', 'entrance', 'minaret', 'wudu', 'mihrab', 'prayer hall', 'masjid gallery'],
      targetSectionId: 'gallery',
      badge: 'Photo Gallery',
      actionText: 'Open Masjid Gallery',
      iconType: 'Images',
      highlightDetails: '5 Original High-Resolution Photographs with 5-Second Slideshow & Fullscreen Zoom'
    });

    // 9. Mosque Location & Directions
    items.push({
      id: 'mosque-location-directions',
      title: 'Mosque Location, Address & Google Maps Directions',
      category: 'facility',
      categoryLabel: 'Location & Map',
      subtitle: 'Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, District Vehari, Punjab',
      description: 'Find directions, open in Google Maps app, view parking info, and copy full address for navigation.',
      tags: ['location', 'address', 'map', 'google maps', 'directions', 'gaggoo mandi', 'gaggoo garden', 'vehari', 'punjab', 'chak 187', 'find us', 'pata', 'street 1'],
      targetSectionId: 'location',
      badge: 'Gaggoo Mandi',
      actionText: 'Get Directions',
      iconType: 'Navigation',
      highlightDetails: 'Chak No. 187, Street No. 1, Gaggoo Garden, Gaggoo Mandi, District Vehari, Punjab'
    });

    // 9. Ask Imam & Religious Guidance
    items.push({
      id: 'ask-imam-fatawa',
      title: 'Ask the Imam – Islamic Q&A and Fatawa Desk',
      category: 'service',
      categoryLabel: 'Religious Guidance',
      subtitle: `Imam ${MOSQUE_INFO.imamName}`,
      description: 'Submit your confidential queries regarding Taharah, Salah, Family Law, Inheritance, and Contemporary Islamic Ethics.',
      tags: ['ask imam', 'hafiz ikram', 'fatwa', 'fatawa', 'question', 'ruling', 'scholar', 'marriage', 'divorce', 'inheritance', 'halal'],
      targetSectionId: 'ask-imam',
      badge: 'Confidential',
      actionText: `Submit Question to ${MOSQUE_INFO.imamName}`,
      iconType: 'MessageSquareText',
    });

    return items;
  }, []);

  // Filter items based on query keywords and selected category
  const filteredResults = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    const keywords = cleanQuery.split(/\s+/).filter(Boolean);

    return searchableData.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // If no query entered, show top featured items for category
      if (keywords.length === 0) {
        return true;
      }

      const searchableText = `${item.title} ${item.subtitle || ''} ${item.description} ${item.tags.join(' ')} ${item.categoryLabel}`.toLowerCase();

      // Check if all or any keywords match (support multi-term search)
      return keywords.every((kw) => searchableText.includes(kw));
    });
  }, [searchableData, query, selectedCategory]);

  const categories = [
    { id: 'all', label: 'All Content', count: searchableData.length },
    { id: 'prayer', label: 'Prayer Times', count: searchableData.filter(i => i.category === 'prayer').length },
    { id: 'facility', label: 'Facilities & Heritage', count: searchableData.filter(i => i.category === 'facility').length },
    { id: 'service', label: 'Services & Janazah', count: searchableData.filter(i => i.category === 'service').length },
    { id: 'donation', label: 'Zakat & Donations', count: searchableData.filter(i => i.category === 'donation').length },
    { id: 'event', label: 'Events', count: searchableData.filter(i => i.category === 'event').length },
    { id: 'tools', label: 'Islamic Tools', count: searchableData.filter(i => i.category === 'tools').length },
  ];

  const popularKeywords = [
    'Janazah 24/7',
    'Fajr Time',
    'Jummah',
    'Dars-e-Hadith',
    'Zakat Calculator',
    'Nikah Marriage',
    'Tasbeeh Counter',
    'Qibla Direction',
    'Sisters Circle',
    'Foodbank',
    'Ask Imam'
  ];

  const handleSelectResult = (item: SearchResultItem) => {
    onNavigate(item.targetSectionId, item.id);
    onClose();
  };

  // Helper to render icon
  const renderIcon = (type: string) => {
    switch (type) {
      case 'Clock':
        return <Clock className="w-5 h-5 text-emerald-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-amber-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-red-400" />;
      case 'Heart':
        return <Heart className="w-5 h-5 text-rose-400" />;
      case 'Calendar':
        return <Calendar className="w-5 h-5 text-emerald-300" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-teal-300" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-300" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-stone-300" />;
      case 'MessageSquareText':
        return <MessageSquareText className="w-5 h-5 text-amber-400" />;
      default:
        return <BookOpen className="w-5 h-5 text-emerald-400" />;
    }
  };

  // Helper to highlight matching keyword text
  const highlightMatch = (text: string, searchQuery: string) => {
    if (!searchQuery.trim()) return text;
    const cleanTokens = searchQuery.trim().split(/\s+/).filter(Boolean);
    if (cleanTokens.length === 0) return text;

    const regex = new RegExp(`(${cleanTokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-amber-300/30 text-amber-200 font-semibold px-0.5 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  if (!isOpen) return null;

  return (
    <div
      id="global-search-backdrop"
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="global-search-modal"
        className="w-full max-w-3xl bg-stone-900 border border-emerald-700/50 rounded-2xl shadow-2xl overflow-hidden my-6 text-stone-100 flex flex-col max-h-[88vh]"
      >
        {/* Header Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-emerald-800/40 bg-stone-900/90 relative">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-700/60 text-emerald-400">
              <Search className="w-5 h-5" />
            </div>

            <div className="flex-1 relative">
              <input
                ref={inputRef}
                id="portal-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prayer times, madrasah, janazah, events, zakat, azkar..."
                className="w-full bg-stone-950/70 border border-emerald-700/50 focus:border-amber-400 rounded-xl px-4 py-3 text-stone-100 placeholder-stone-400 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-400/20 pr-10 transition-all font-medium"
              />
              {query && (
                <button
                  id="clear-search-btn"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-200 rounded-full hover:bg-stone-800"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              id="close-search-modal-btn"
              onClick={onClose}
              className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer border border-stone-700"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Popular Search Suggestions */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            <span className="text-stone-400 flex items-center gap-1 font-medium whitespace-nowrap">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Quick:
            </span>
            {popularKeywords.map((kw) => (
              <button
                key={kw}
                onClick={() => setQuery(kw)}
                className={`px-2.5 py-1 rounded-lg border whitespace-nowrap transition-all cursor-pointer text-xs ${
                  query.toLowerCase() === kw.toLowerCase()
                    ? 'bg-amber-500 text-stone-950 border-amber-400 font-semibold shadow-sm'
                    : 'bg-stone-800/80 hover:bg-stone-700 text-stone-300 border-stone-700/60'
                }`}
              >
                {kw}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs border-t border-stone-800/80 pt-2.5">
            <Filter className="w-3.5 h-3.5 text-emerald-400 mr-1 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer font-medium text-xs flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-700 text-amber-200 border border-emerald-500 shadow-sm'
                    : 'bg-stone-800/60 hover:bg-stone-800 text-stone-400 hover:text-stone-200 border border-stone-800'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedCategory === cat.id ? 'bg-emerald-900 text-amber-300' : 'bg-stone-900 text-stone-400'}`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Header / Summary */}
        <div className="px-5 py-2.5 bg-stone-950/60 border-b border-stone-800 flex items-center justify-between text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <span>
              Showing <strong className="text-emerald-300">{filteredResults.length}</strong> {filteredResults.length === 1 ? 'match' : 'matches'}
              {query && (
                <> for keyword "<span className="text-amber-300 font-semibold">{query}</span>"</>
              )}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-stone-400">
            <span>Press <kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 text-[10px]">Esc</kbd> to exit</span>
          </div>
        </div>

        {/* Results List Area */}
        <div id="search-results-list" className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-stone-800/80 flex items-center justify-center text-stone-500">
                <Search className="w-7 h-7" />
              </div>
              <h4 className="text-base font-semibold text-stone-300">No matching mosque content found</h4>
              <p className="text-xs sm:text-sm text-stone-400 max-w-md mx-auto">
                We couldn't find any results matching "<span className="text-amber-300">{query}</span>". Try searching for general terms like <span className="text-emerald-300 underline cursor-pointer" onClick={() => setQuery('Prayer')}>Prayer</span>, <span className="text-emerald-300 underline cursor-pointer" onClick={() => setQuery('Janazah')}>Janazah</span>, <span className="text-emerald-300 underline cursor-pointer" onClick={() => setQuery('Quran')}>Quran</span>, or <span className="text-emerald-300 underline cursor-pointer" onClick={() => setQuery('Zakat')}>Zakat</span>.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-2 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-stone-100 text-xs font-semibold"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            filteredResults.map((item) => (
              <div
                key={item.id}
                id={`search-item-${item.id}`}
                onClick={() => handleSelectResult(item)}
                className="group p-4 rounded-xl bg-stone-950/50 hover:bg-emerald-950/40 border border-stone-800 hover:border-emerald-700/60 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm hover:shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-stone-800 group-hover:bg-emerald-900/80 border border-stone-700/60 group-hover:border-emerald-600/60 flex items-center justify-center shrink-0 transition-colors">
                    {renderIcon(item.iconType)}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-300 border border-emerald-700/50">
                        {item.categoryLabel}
                      </span>
                      {item.badge && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-base font-semibold text-stone-100 group-hover:text-amber-300 transition-colors">
                      {highlightMatch(item.title, query)}
                    </h4>

                    {item.subtitle && (
                      <p className="text-xs text-amber-200/80 font-medium">
                        {highlightMatch(item.subtitle, query)}
                      </p>
                    )}

                    <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed">
                      {highlightMatch(item.description, query)}
                    </p>

                    {item.highlightDetails && (
                      <div className="pt-1 flex items-center gap-2 text-[11px] text-emerald-400 font-mono">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>{item.highlightDetails}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="sm:self-center shrink-0 flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-800/60">
                  <span className="text-xs font-medium text-emerald-400 group-hover:text-amber-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {item.actionText || 'Jump to Section'}
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info & Quick Links */}
        <div className="p-3.5 bg-stone-950 border-t border-stone-800 flex flex-wrap items-center justify-between text-xs text-stone-400 gap-2">
          <div className="flex items-center gap-2">
            <span className="font-arabic text-amber-300/80 text-sm">مَسْجِدُ عَائِشَةَ الصِّدِّيقَةِ</span>
            <span>• {MOSQUE_INFO.phone}</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${MOSQUE_INFO.emergencyFuneralPhone.replace(/[^0-9+]/g, '')}`}
              className="text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
            >
              <Phone className="w-3.5 h-3.5" />
              24/7 Janazah Hotline
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
