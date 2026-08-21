import React, { useState } from 'react';
import { 
  Images, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles,
  Camera
} from 'lucide-react';

import mosqueEntranceImg from '../assets/images/mosque_real_entrance_1787296901214.jpg';
import mosqueHallImg from '../assets/images/mosque_real_hall_1787296958554.jpg';
import mosqueWuduImg from '../assets/images/mosque_real_wudu_1787296929834.jpg';
import mosqueMinaretImg from '../assets/images/mosque_real_minaret_1787296915446.jpg';

export interface MosquePhoto {
  id: string;
  title: string;
  urduTitle: string;
  category: string;
  image: string;
  caption: string;
}

export const MOSQUE_PHOTOS: MosquePhoto[] = [
  {
    id: 'entrance',
    title: 'Main Entrance & Red-Brick Plaque',
    urduTitle: 'مرکزی دروازہ و جامع مسجد عائشہ صدیقہؓ تختی',
    category: 'Exterior',
    image: mosqueEntranceImg,
    caption: 'Authentic front view showing the engraved stone plaque "عائشہ صدیقہ مسجد", iron gateway, and traditional red-brick construction.',
  },
  {
    id: 'hall',
    title: 'Main Congregational Prayer Sanctuary',
    urduTitle: 'مرکزی ہال و باجماعت نماز کی صفیں',
    category: 'Interior',
    image: mosqueHallImg,
    caption: 'Spacious sunlit prayer hall with traditional arched windows, clean carpets, and congregational prayer capacity.',
  },
  {
    id: 'wudu',
    title: 'Wudu Khana (Ablution Area)',
    urduTitle: 'صاف ستھرا وضو خانہ و نشستیں',
    category: 'Facilities',
    image: mosqueWuduImg,
    caption: 'Clean tiled ablution facility with water taps, raised foot-washing stations, and wooden seating stools.',
  },
  {
    id: 'minaret',
    title: 'Striped Minaret & Adhan Tower',
    urduTitle: 'مینارِ مسجد و اذان کا ٹاور',
    category: 'Architecture',
    image: mosqueMinaretImg,
    caption: 'The iconic multi-striped minaret with crescent spire and sound system broadcasting the sacred call to prayer.',
  },
];

export const MosquePhotoGallery: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const handleOpenLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const handleCloseLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + MOSQUE_PHOTOS.length) % MOSQUE_PHOTOS.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % MOSQUE_PHOTOS.length);
    }
  };

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-[#faf8f5] text-stone-900 relative scroll-mt-16 border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300/80 text-xs font-semibold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-emerald-700" />
            <span>Photographs & Architecture</span>
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-bold text-stone-900 tracking-tight leading-tight">
            Gallery
          </h2>

          <p className="font-arabic text-emerald-800 text-lg font-semibold mt-1">
            تصاویرِ جامع مسجد عائشہ صدیقہؓ — گگو منڈی
          </p>

          <p className="text-stone-600 text-base sm:text-lg mt-2 max-w-2xl mx-auto leading-relaxed">
            Authentic photographs of Ayesha Sadiqqa Mosque featuring the entrance, prayer hall, wudu area, and minaret.
          </p>
        </div>

        {/* 4 Authentic Photos 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOSQUE_PHOTOS.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => handleOpenLightbox(index)}
              className="group cursor-pointer rounded-3xl bg-white border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-600/50 transition-all duration-300 flex flex-col"
            >
              {/* Photo Image with Hover Zoom */}
              <div className="relative h-64 w-full overflow-hidden bg-stone-900">
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-950/80 backdrop-blur-xs text-amber-300 text-[11px] font-bold border border-emerald-700/60 shadow-sm">
                    {photo.category}
                  </span>
                </div>

                {/* Hover Zoom Icon */}
                <div className="absolute inset-0 bg-emerald-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-white/90 text-emerald-900 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Photo Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <div className="font-urdu text-xs font-bold text-emerald-800 line-clamp-1">
                    {photo.urduTitle}
                  </div>
                  <h3 className="font-display font-bold text-base text-stone-900 group-hover:text-emerald-800 transition-colors mt-0.5">
                    {photo.title}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed mt-1 line-clamp-2">
                    {photo.caption}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-medium">
                  <span>Click to view photo</span>
                  <span className="text-emerald-700 font-semibold group-hover:underline">Enlarge ↗</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPhotoIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={handleCloseLightbox}
        >
          <div 
            className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-800 text-white animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseLightbox}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-stone-950/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-stone-950/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer"
              title="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-stone-950/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer"
              title="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Image */}
            <div className="relative h-[55vh] sm:h-[65vh] w-full bg-black flex items-center justify-center">
              <img
                src={MOSQUE_PHOTOS[selectedPhotoIndex].image}
                alt={MOSQUE_PHOTOS[selectedPhotoIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Lightbox Details */}
            <div className="p-6 bg-stone-950 border-t border-stone-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-urdu text-xs text-amber-300 font-bold">
                  {MOSQUE_PHOTOS[selectedPhotoIndex].urduTitle}
                </span>
                <span className="text-xs text-stone-400">
                  {selectedPhotoIndex + 1} / {MOSQUE_PHOTOS.length}
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                {MOSQUE_PHOTOS[selectedPhotoIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300">
                {MOSQUE_PHOTOS[selectedPhotoIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
