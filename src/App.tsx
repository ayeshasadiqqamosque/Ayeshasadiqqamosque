import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PrayerTimesSection } from './components/PrayerTimesSection';
import { EventsSection } from './components/EventsSection';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { ServicesSection } from './components/ServicesSection';
import { AskImamSection } from './components/AskImamSection';
import { MosquePhotoGallery } from './components/MosquePhotoGallery';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { ZakatAndDonations } from './components/ZakatAndDonations';
import { Footer } from './components/Footer';
import { GlobalSearch } from './components/GlobalSearch';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showMonthlyTimetableModal, setShowMonthlyTimetableModal] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState<string>('');

  // Global keyboard shortcut: Ctrl+K or Cmd+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenSearch = (initialQuery: string = '') => {
    setSearchInitialQuery(initialQuery);
    setIsSearchOpen(true);
  };

  const handleNavigate = (sectionId: string, itemId?: string) => {
    setActiveTab(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (itemId) {
        setTimeout(() => {
          const itemEl = document.getElementById(itemId);
          if (itemEl) {
            itemEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            itemEl.classList.add('ring-4', 'ring-amber-400', 'ring-offset-2', 'transition-all', 'duration-500');
            setTimeout(() => {
              itemEl.classList.remove('ring-4', 'ring-amber-400', 'ring-offset-2');
            }, 2500);
          }
        }, 400);
      }
    }
  };

  const handleOpenDonateModal = (causeId?: string) => {
    handleNavigate('donate-sadaqah', causeId);
  };

  const handleOpenPrayerSchedule = () => {
    setShowMonthlyTimetableModal(true);
  };

  const handleOpenAskImam = () => {
    handleNavigate('ask-imam');
  };

  const handleScrollToPrayerTimes = () => {
    handleNavigate('prayer-times');
  };

  return (
    <div id="mosque-portal" className="min-h-screen bg-[#faf8f5] text-stone-900 flex flex-col font-sans selection:bg-emerald-800 selection:text-amber-200">
      {/* Top Sticky Navbar with 11-Option Hamburger Menu */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDonateModal={handleOpenDonateModal}
        onOpenPrayerSchedule={handleOpenPrayerSchedule}
        onOpenSearch={handleOpenSearch}
      />

      {/* Main Single Continuous Long-Scroll Page Content */}
      <main className="flex-1">
        {/* 1. HOME / HERO */}
        <HeroSection
          onScrollToPrayerTimes={handleScrollToPrayerTimes}
          onNavigate={handleNavigate}
        />

        {/* 2. PRAYER TIMES */}
        <PrayerTimesSection
          onOpenDonateModal={handleOpenDonateModal}
          showMonthlyModal={showMonthlyTimetableModal}
          setShowMonthlyModal={setShowMonthlyTimetableModal}
        />

        {/* 3. EVENTS */}
        <EventsSection />

        {/* 4. ABOUT US */}
        <AboutSection />

        {/* 5. FACILITIES */}
        <FacilitiesSection />

        {/* 6. COMMUNITY SERVICES */}
        <ServicesSection onOpenAskImam={handleOpenAskImam} />

        {/* 7. ASK IMAM */}
        <AskImamSection />

        {/* 8. GALLERY */}
        <MosquePhotoGallery />

        {/* 9. LOCATION */}
        <LocationSection />

        {/* 10. CONTACT US */}
        <ContactSection />

        {/* 11. DONATE & SADAQAH */}
        <ZakatAndDonations />
      </main>

      {/* Global Interactive Search Modal with Keyword Filtering */}
      <GlobalSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
        initialQuery={searchInitialQuery}
      />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenDonateModal={handleOpenDonateModal}
        onOpenPrayerSchedule={handleOpenPrayerSchedule}
      />
    </div>
  );
}
