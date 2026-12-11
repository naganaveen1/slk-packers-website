import React, { useState, useEffect, useRef } from 'react';
import {
  Package,
  Truck,
  Home,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import WhatsAppBanner from './WhatsAppBanner';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/businessInfo';

const CATEGORY_ICONS = {
  Packing: Package,
  Transportation: Truck,
  Moving: Home,
};

// Asymmetric masonry proportions matching 06-gallery.png when viewing "All"
const ALL_GRID_SPANS = [
  'lg:col-span-3',
  'lg:col-span-4',
  'lg:col-span-5',
  'lg:col-span-3',
  'lg:col-span-5',
  'lg:col-span-4',
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const isLightboxOpen = lightboxIndex !== null && filteredItems[lightboxIndex];

  useEffect(() => {
    if (isLightboxOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        lastTriggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, filteredItems.length]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  const openLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section id="gallery" className="py-14 sm:py-18 lg:py-20 bg-white relative">
      <div className="slk-container">
        <SectionHeading
          title="Our Work Gallery"
          titleColor="red"
          titleLines={true}
          subtitle="A glimpse into the moving and packing process."
        />

        {/* Category Filter Chips — clean 2x2 grid on narrow phones, centered pill row on >= 430px */}
        <div
          role="group"
          aria-label="Filter gallery by service category"
          className="mt-7 grid grid-cols-2 min-[430px]:flex min-[430px]:flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-sm min-[430px]:max-w-none mx-auto"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const IconComponent = CATEGORY_ICONS[category];

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49] ${
                  isActive
                    ? 'bg-[#E51E26] text-white shadow-[0_6px_18px_rgba(229,30,38,0.28)]'
                    : 'bg-white text-[#071D49] border border-[#CBD8EE] hover:border-[#071D49] hover:bg-[#EFF4FC]'
                }`}
              >
                {IconComponent && (
                  <IconComponent
                    className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#071D49]'}`}
                  />
                )}
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Asymmetric Masonry-Style Photo Grid */}
        <div
          className={`mt-8 grid grid-cols-1 sm:grid-cols-2 ${
            selectedCategory === 'All' ? 'lg:grid-cols-12' : 'lg:grid-cols-3'
          } gap-4 sm:gap-5`}
        >
          {filteredItems.map((item, idx) => {
            const desktopSpan =
              selectedCategory === 'All' ? ALL_GRID_SPANS[idx % ALL_GRID_SPANS.length] : '';

            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`View ${item.title} (${item.category})`}
                className={`group relative rounded-2xl overflow-hidden bg-slate-100 shadow-[0_8px_24px_rgba(7,29,73,0.08)] border border-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E51E26] h-52 min-[390px]:h-56 lg:h-60 ${desktopSpan}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Visible mobile touch caption + hover desktop reveal */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071D49]/80 via-[#071D49]/15 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 sm:p-4">
                  <div className="flex justify-end">
                    <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 text-[#071D49] flex items-center justify-center shadow-sm">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="inline-block bg-[#E51E26] text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <p className="mt-1 text-white font-bold text-sm sm:text-base leading-snug">
                      {item.title}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom WhatsApp Banner */}
        <WhatsAppBanner
          variant="solid-red"
          title="Need Assistance? Chat with us on WhatsApp!"
          subtitle="Get instant support for your moving needs."
          message="Hello SLK Packers and Movers, I saw your work gallery and would like a quote for my move."
        />
      </div>

      {/* Accessible Keyboard-Navigable Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filteredItems[lightboxIndex].title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#071D49]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#071D49]/85 hover:bg-[#E51E26] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev / Next Navigation */}
            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-[#071D49] shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-[#071D49] shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </>
            )}

            <div className="bg-slate-950 flex items-center justify-center max-h-[65vh] sm:max-h-[70vh] overflow-hidden">
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].alt}
                className="w-full max-h-[65vh] sm:max-h-[70vh] object-contain"
              />
            </div>

            <div className="px-4 py-3 sm:px-6 sm:py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-100">
              <div>
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#E51E26]">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="text-lg font-extrabold text-[#071D49]">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-sm text-[#34415B]">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#64748B] shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
