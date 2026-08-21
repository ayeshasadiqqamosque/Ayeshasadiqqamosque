import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Compass, 
  BookOpen, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  Calendar, 
  MapPin, 
  Share2, 
  ArrowRight,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TASBEEH_AZKAR, DAILY_REFLECTION } from '../data/mosqueData';
import { TasbeehDhikr } from '../types';

export const IslamicToolsSection: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'tasbeeh' | 'qibla' | 'reflection' | 'calendar'>('tasbeeh');

  // Tasbeeh state
  const [selectedZikrIndex, setSelectedZikrIndex] = useState<number>(0);
  const [count, setCount] = useState<number>(0);
  const [totalCompletedCycles, setTotalCompletedCycles] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isAnimatingTap, setIsAnimatingTap] = useState<boolean>(false);

  // Qibla state
  const [selectedCity, setSelectedCity] = useState<string>('london');
  const [qiblaAngle, setQiblaAngle] = useState<number>(118.9);
  const [userCompassHeading, setUserCompassHeading] = useState<number>(0);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationStatus, setLocationStatus] = useState<string>('Selected: London, United Kingdom (118.9° ESE)');

  // Daily Reflection state
  const [reflectionLanguage, setReflectionLanguage] = useState<'both' | 'english' | 'urdu'>('both');
  const [copiedAyah, setCopiedAyah] = useState<boolean>(false);
  const [playingRecitation, setPlayingRecitation] = useState<boolean>(false);

  const activeZikr = TASBEEH_AZKAR[selectedZikrIndex];

  // Sound beep for Tasbeeh
  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {
      console.log(e);
    }
  };

  const handleIncrementTasbeeh = () => {
    setIsAnimatingTap(true);
    setTimeout(() => setIsAnimatingTap(false), 120);
    playClickSound();

    const newCount = count + 1;
    if (newCount >= activeZikr.target) {
      setCount(0);
      setTotalCompletedCycles(prev => prev + 1);
      try {
        confetti({
          particleCount: 50,
          spread: 50,
          origin: { y: 0.7 },
          colors: ['#10b981', '#f59e0b', '#047857'],
        });
      } catch (e) {
        console.log(e);
      }
    } else {
      setCount(newCount);
    }
  };

  const handleResetTasbeeh = () => {
    setCount(0);
  };

  // City Qibla Angles
  const cityAngles: Record<string, { name: string; angle: number; desc: string }> = {
    london: { name: 'London, UK', angle: 118.9, desc: '118.9° (East-South-East)' },
    birmingham: { name: 'Birmingham, UK', angle: 119.5, desc: '119.5° (East-South-East)' },
    manchester: { name: 'Manchester, UK', angle: 120.2, desc: '120.2° (East-South-East)' },
    newyork: { name: 'New York, USA', angle: 58.5, desc: '58.5° (East-North-East)' },
    toronto: { name: 'Toronto, Canada', angle: 54.3, desc: '54.3° (North-East)' },
    lahore: { name: 'Lahore, Pakistan', angle: 261.2, desc: '261.2° (West-South-West)' },
    karachi: { name: 'Karachi, Pakistan', angle: 270.8, desc: '270.8° (Due West)' },
    dubai: { name: 'Dubai, UAE', angle: 262.3, desc: '262.3° (West)' },
  };

  const handleCityChange = (cityKey: string) => {
    setSelectedCity(cityKey);
    const city = cityAngles[cityKey];
    if (city) {
      setQiblaAngle(city.angle);
      setLocationStatus(`Selected: ${city.name} (${city.desc})`);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    setLocationStatus('Locating coordinates...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        // Formula for Qibla Bearing to Kaaba (Lat: 21.4225, Lng: 39.8262)
        const kaabaLat = (21.4225 * Math.PI) / 180;
        const kaabaLng = (39.8262 * Math.PI) / 180;
        const userLatRad = (lat * Math.PI) / 180;
        const userLngRad = (lng * Math.PI) / 180;

        const y = Math.sin(kaabaLng - userLngRad);
        const x =
          Math.cos(userLatRad) * Math.tan(kaabaLat) -
          Math.sin(userLatRad) * Math.cos(kaabaLng - userLngRad);
        let qibla = (Math.atan2(y, x) * 180) / Math.PI;
        qibla = (qibla + 360) % 360;

        setQiblaAngle(Math.round(qibla * 10) / 10);
        setLocationStatus(`GPS Live: Coordinates (${lat.toFixed(2)}°, ${lng.toFixed(2)}°) → Qibla ${qibla.toFixed(1)}°`);
      },
      (error) => {
        setIsLocating(false);
        setLocationStatus('Could not access GPS. Defaulting to Mosque London bearing.');
      },
      { timeout: 8000 }
    );
  };

  const handleCopyAyah = () => {
    const text = `${DAILY_REFLECTION.ayahArabic}\n\n"${DAILY_REFLECTION.ayahEnglish}"\n\n[${DAILY_REFLECTION.surahReference}]`;
    navigator.clipboard.writeText(text);
    setCopiedAyah(true);
    setTimeout(() => setCopiedAyah(false), 2500);
  };

  const handleReciteAyah = () => {
    setPlayingRecitation(!playingRecitation);
    if (!playingRecitation) {
      try {
        const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        const freqs = [349.23, 392.00, 440.00, 493.88, 523.25, 493.88, 440.00, 392.00, 349.23];
        freqs.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.5);
          gain.gain.setValueAtTime(0, audioCtx.currentTime + i * 0.5);
          gain.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + i * 0.5 + 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.5 + 0.48);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + i * 0.5);
          osc.stop(audioCtx.currentTime + i * 0.5 + 0.5);
        });
        setTimeout(() => setPlayingRecitation(false), 4600);
      } catch (e) {
        console.log(e);
      }
    }
  };

  return (
    <section id="tools" className="py-16 bg-stone-900 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950 border border-emerald-700 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Spiritual Companions for Your Day</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Interactive Islamic Tools
          </h2>

          <p className="text-stone-300 text-xs sm:text-sm mt-2 max-w-xl mx-auto">
            Engage your heart with digital Tasbeeh, find the exact Qibla direction towards the Holy Kaaba, and reflect on the daily Quranic wisdom.
          </p>

          {/* Tool Tab selector */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-stone-950/80 border border-stone-800">
            <button
              onClick={() => setActiveTool('tasbeeh')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTool === 'tasbeeh'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Digital Tasbeeh</span>
            </button>

            <button
              onClick={() => setActiveTool('qibla')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTool === 'qibla'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Qibla Finder</span>
            </button>

            <button
              onClick={() => setActiveTool('reflection')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTool === 'reflection'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Daily Ayah & Hadith</span>
            </button>

            <button
              onClick={() => setActiveTool('calendar')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTool === 'calendar'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Islamic Calendar Dates</span>
            </button>
          </div>
        </div>

        {/* 1. DIGITAL TASBEEH COUNTER */}
        {activeTool === 'tasbeeh' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Azkar Selector Left */}
            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                Choose Dhikr (Supplication):
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {TASBEEH_AZKAR.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedZikrIndex(idx);
                      setCount(0);
                    }}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                      selectedZikrIndex === idx
                        ? 'bg-emerald-950 border-amber-400 ring-1 ring-amber-400'
                        : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-stone-100">{item.transliteration}</span>
                      <span className="font-arabic text-sm text-amber-300 font-semibold">{item.arabic}</span>
                    </div>
                    <p className="text-[11px] text-stone-400 mt-1 line-clamp-1">{item.translation}</p>
                    <div className="flex justify-between items-center mt-2 text-[10px] text-emerald-400">
                      <span>Target: {item.target} times</span>
                      <span className="font-urdu text-stone-400">{item.urduTranslation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Counter Ring Right */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="w-full max-w-sm p-7 rounded-3xl bg-stone-950 border border-stone-800 shadow-2xl flex flex-col items-center text-center relative overflow-hidden">
                {/* Sound & Reset controls */}
                <div className="w-full flex items-center justify-between mb-4">
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className="p-2 rounded-xl bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800 cursor-pointer"
                    title="Toggle audio click"
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
                  </button>

                  <div className="text-xs text-stone-400 font-medium">
                    Cycles Completed: <strong className="text-amber-300">{totalCompletedCycles}</strong>
                  </div>

                  <button
                    onClick={handleResetTasbeeh}
                    className="p-2 rounded-xl bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800 cursor-pointer"
                    title="Reset Counter"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>

                {/* Selected Dhikr Display */}
                <div className="my-2">
                  <span className="font-arabic text-2xl sm:text-3xl text-amber-300 font-bold tracking-wide">
                    {activeZikr.arabic}
                  </span>
                  <div className="text-sm font-semibold text-stone-100 mt-1">
                    {activeZikr.transliteration}
                  </div>
                  <p className="text-xs text-stone-400 mt-0.5 max-w-xs">
                    "{activeZikr.translation}"
                  </p>
                </div>

                {/* Large Interactive Tap Circle */}
                <div className="my-6 relative flex items-center justify-center">
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-xl"></div>

                  <button
                    onClick={handleIncrementTasbeeh}
                    className={`w-44 h-44 rounded-full bg-gradient-to-br from-emerald-800 via-emerald-900 to-stone-950 border-4 border-amber-400/60 shadow-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-150 transform active:scale-90 select-none ${
                      isAnimatingTap ? 'scale-95 border-amber-300' : 'hover:scale-102 hover:border-amber-400'
                    }`}
                  >
                    <span className="text-xs font-semibold text-emerald-300 uppercase tracking-widest">
                      Count
                    </span>
                    <span className="text-5xl font-black text-white font-mono tracking-tight my-1">
                      {count}
                    </span>
                    <span className="text-xs text-stone-400">
                      Goal: {activeZikr.target}
                    </span>
                  </button>
                </div>

                {/* Progress bar */}
                <div className="w-full space-y-1">
                  <div className="flex justify-between text-[11px] text-stone-400">
                    <span>Progress to Goal</span>
                    <span className="text-amber-300 font-semibold">{Math.round((count / activeZikr.target) * 100)}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-900 rounded-full overflow-hidden border border-stone-800">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-200"
                      style={{ width: `${(count / activeZikr.target) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-4 text-[11px] text-stone-400 italic bg-stone-900/60 p-2.5 rounded-xl border border-stone-800 w-full">
                  ✨ {activeZikr.virtue}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. QIBLA COMPASS & FINDER */}
        {activeTool === 'qibla' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Visual Compass Box */}
            <div className="p-8 rounded-3xl bg-stone-950 border border-stone-800 shadow-2xl flex flex-col items-center text-center">
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-4">
                Holy Kaaba Direction (Makkah Al-Mukarramah)
              </div>

              {/* Animated Compass Dial */}
              <div className="relative w-64 h-64 rounded-full border-4 border-emerald-800/80 bg-stone-900/90 flex items-center justify-center shadow-inner">
                {/* Compass Cardinal Points */}
                <span className="absolute top-2 font-bold text-xs text-stone-400">N (0°)</span>
                <span className="absolute right-3 font-bold text-xs text-stone-400">E (90°)</span>
                <span className="absolute bottom-2 font-bold text-xs text-stone-400">S (180°)</span>
                <span className="absolute left-3 font-bold text-xs text-stone-400">W (270°)</span>

                {/* Dial tick marks */}
                <div className="absolute inset-4 rounded-full border border-dashed border-stone-700/60 pointer-events-none"></div>

                {/* Rotating Qibla Pointer towards Makkah */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out"
                  style={{ transform: `rotate(${qiblaAngle}deg)` }}
                >
                  <div className="flex flex-col items-center h-full justify-between py-5 pointer-events-none">
                    {/* Kaaba Emblem at Top */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-amber-400 rounded-lg border-2 border-stone-950 flex items-center justify-center shadow-lg transform -rotate-45">
                        <div className="w-3 h-3 bg-stone-950 rounded-sm"></div>
                      </div>
                      <span className="text-[10px] font-extrabold text-amber-300 bg-stone-950 px-1.5 py-0.5 rounded border border-amber-400/50 mt-1">
                        KAABA {qiblaAngle}°
                      </span>
                    </div>

                    {/* Compass Center Pivot */}
                    <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-stone-950 shadow"></div>

                    {/* Opposite pointer */}
                    <div className="w-1.5 h-6 bg-red-500/60 rounded-full"></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <div className="text-2xl font-black text-amber-300 font-mono">
                  {qiblaAngle}° from North
                </div>
                <p className="text-xs text-stone-400 mt-1">
                  Face slightly South of East in the UK/London region
                </p>
              </div>
            </div>

            {/* Location Selector & GPS Guide */}
            <div className="space-y-5">
              <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-4">
                <h3 className="font-bold text-sm text-stone-100 uppercase tracking-wider">
                  Location & Bearing Settings
                </h3>

                <div>
                  <label className="block text-xs text-stone-400 mb-1.5">
                    Select Your City / Region:
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => handleCityChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs font-medium text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {Object.entries(cityAngles).map(([key, city]) => (
                      <option key={key} value={key}>
                        {city.name} — {city.desc}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleDetectLocation}
                    disabled={isLocating}
                    className="w-full py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <MapPin className="w-4 h-4 text-amber-300" />
                    <span>{isLocating ? 'Acquiring GPS...' : 'Use My Exact Live GPS Location'}</span>
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-stone-900 text-[11px] text-emerald-300 border border-stone-800 font-mono">
                  {locationStatus}
                </div>
              </div>

              {/* Kaaba Coordinates & Spiritual Note */}
              <div className="p-5 rounded-3xl bg-emerald-950/60 border border-emerald-800/60 text-xs text-stone-300 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>The Sacred Direction (Al-Qiblah)</span>
                </div>
                <p className="leading-relaxed">
                  "Turn your face toward the Sacred Mosque (Al-Masjid Al-Haram), and wherever you are, turn your faces toward it." (Surah Al-Baqarah 2:144)
                </p>
                <div className="pt-1 text-[10px] text-stone-400">
                  Kaaba Coordinates: 21°25'21.1"N 39°49'34.3"E • Makkah Al-Mukarramah
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. DAILY QURAN AYAH & HADITH REFLECTION */}
        {activeTool === 'reflection' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Daily Ayah Card */}
            <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-emerald-950 via-stone-950 to-emerald-950 border border-emerald-700/60 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-emerald-900">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-300" />
                  <span className="font-bold text-sm text-stone-100 uppercase tracking-wider">
                    Today's Quranic Ayah
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleReciteAyah}
                    className="px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-amber-300 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{playingRecitation ? 'Reciting...' : 'Listen Recitation'}</span>
                  </button>

                  <button
                    onClick={handleCopyAyah}
                    className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedAyah ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAyah ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Arabic Ayah */}
              <div className="py-6 text-center">
                <p className="font-arabic text-2xl sm:text-3xl md:text-4xl text-amber-200 font-bold leading-loose">
                  {DAILY_REFLECTION.ayahArabic}
                </p>
                <div className="mt-3 inline-block px-3 py-1 rounded-full bg-emerald-900/60 text-amber-300 text-xs font-semibold border border-emerald-700">
                  {DAILY_REFLECTION.surahReference}
                </div>
              </div>

              {/* English & Urdu Translations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-emerald-900 text-xs sm:text-sm">
                <div className="space-y-1">
                  <span className="text-emerald-400 font-semibold text-[11px] uppercase tracking-wider">English Translation:</span>
                  <p className="text-stone-200 leading-relaxed italic">
                    "{DAILY_REFLECTION.ayahEnglish}"
                  </p>
                </div>
                <div className="space-y-1 text-right">
                  <span className="text-emerald-400 font-semibold text-[11px] uppercase tracking-wider font-urdu">اردو ترجمہ:</span>
                  <p className="font-urdu text-stone-200 leading-relaxed text-sm">
                    {DAILY_REFLECTION.ayahUrdu}
                  </p>
                </div>
              </div>
            </div>

            {/* Hadith of the Day */}
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-950 border border-stone-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="font-bold text-sm text-stone-100 uppercase tracking-wider">
                    Hadith of the Day (حَدِيثُ الْيَوْم)
                  </h3>
                </div>
                <span className="text-xs text-stone-400">{DAILY_REFLECTION.hadithNarrator}</span>
              </div>

              <div className="text-center py-2">
                <p className="font-arabic text-xl sm:text-2xl text-amber-300 font-semibold leading-relaxed">
                  {DAILY_REFLECTION.hadithArabic}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-stone-300">
                <div>
                  <strong className="text-stone-100">English:</strong> "{DAILY_REFLECTION.hadithEnglish}"
                </div>
                <div className="text-right font-urdu text-sm">
                  <strong className="text-stone-100">اردو:</strong> {DAILY_REFLECTION.hadithUrdu}
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center text-[11px] text-stone-500 border-t border-stone-800">
                <span>Source: {DAILY_REFLECTION.hadithSource}</span>
                <span className="text-emerald-400 font-medium">Daily Spiritual Boost</span>
              </div>
            </div>
          </div>
        )}

        {/* 4. ISLAMIC CALENDAR & KEY DATES */}
        {activeTool === 'calendar' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-950 border border-stone-800 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Sacred Islamic Dates (1448 AH)
                  </h3>
                  <p className="text-xs text-stone-400">
                    Important Islamic events, Sunnah fasting days & blessed nights.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-900 text-amber-300 text-xs font-semibold">
                  Current Year: 1448 AH
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start justify-between">
                  <div>
                    <div className="text-amber-300 font-bold text-sm">12 Rabi' al-Awwal</div>
                    <div className="text-stone-300 mt-0.5">Seerah of the Holy Prophet Muhammad (ﷺ)</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px]">
                    Upcoming
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start justify-between">
                  <div>
                    <div className="text-amber-300 font-bold text-sm">27 Rajab</div>
                    <div className="text-stone-300 mt-0.5">Al-Isra' wal-Mi'raj (Night of Ascension)</div>
                  </div>
                  <span className="text-stone-500 text-[10px]">Upcoming</span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start justify-between">
                  <div>
                    <div className="text-amber-300 font-bold text-sm">15 Sha'ban</div>
                    <div className="text-stone-300 mt-0.5">Laylat al-Bara'ah (Night of Forgiveness)</div>
                  </div>
                  <span className="text-stone-500 text-[10px]">Upcoming</span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start justify-between">
                  <div>
                    <div className="text-amber-300 font-bold text-sm">1 Ramadan 1448</div>
                    <div className="text-stone-300 mt-0.5">First Day of Fasting & Daily Taraweeh</div>
                  </div>
                  <span className="text-stone-500 text-[10px]">Upcoming</span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start justify-between">
                  <div>
                    <div className="text-amber-300 font-bold text-sm">1 Shawwal</div>
                    <div className="text-stone-300 mt-0.5">Eid al-Fitr Mubarak Celebrations</div>
                  </div>
                  <span className="text-stone-500 text-[10px]">Upcoming</span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 flex items-start justify-between">
                  <div>
                    <div className="text-amber-300 font-bold text-sm">10 Dhul Hijjah</div>
                    <div className="text-stone-300 mt-0.5">Eid al-Adha & Qurbani Sacrifice</div>
                  </div>
                  <span className="text-stone-500 text-[10px]">Upcoming</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
