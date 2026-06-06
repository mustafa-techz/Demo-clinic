"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppImage from "../../components/ui/AppImage";
import AppIcon from "../../components/ui/AppIcon";

interface GalleryItem {
  src: string;
  title: string;
  category: string;
  aspect: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/assets/images/image-1780746104055.png",
    title: "Consultation Chambers",
    category: "Clinic",
    aspect: "aspect-[4/5]"
  },
  {
    src: "/assets/images/no_image.png",
    title: "Natural Herb Dispensary",
    category: "Apothecary",
    aspect: "aspect-[1/1]"
  },
  {
    src: "/assets/images/app_logo.png",
    title: "Raheem Clinic Insignia",
    category: "Branding",
    aspect: "aspect-[1/1]"
  },
  {
    src: "/assets/images/image-1780746104055.png",
    title: "Dr. Khalid Khan - Chief Physician",
    category: "Doctor",
    aspect: "aspect-[1/1]"
  },
  {
    src: "/assets/images/no_image.png",
    title: "Tib-e-Nabwi Preparations",
    category: "Apothecary",
    aspect: "aspect-[4/5]"
  },
  {
    src: "/assets/images/no_image.png",
    title: "Patient Healing Lounge",
    category: "Clinic",
    aspect: "aspect-[16/9]"
  }
];

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex(
        (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
      );
    }
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/5 border border-brand-primary/10">
            <AppIcon name="eye" className="text-brand-primary" size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
              Visual Journey
            </span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-heading-color leading-tight">
            Inside Raheem Unani Clinic
          </h2>
          <p className="text-sm sm:text-base text-body-text/80 leading-relaxed font-sans">
            A glimpse into our pristine healing environment, natural apothecary, and dedicated healthcare chambers.
          </p>
        </div>

        {/* Masonry Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(idx)}
              className={`break-inside-avoid relative overflow-hidden rounded-2xl border border-brand-primary/5 shadow-sm cursor-pointer group bg-background-secondary ${item.aspect}`}
            >
              <AppImage
                src={item.src}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-brand-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-brand-accent">
                  {item.category}
                </p>
                <h4 className="font-serif font-bold text-white text-base mt-1 leading-snug">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-heading-color/90 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-8 select-none"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Close lightbox"
            >
              <AppIcon name="x" size={24} />
            </button>

            {/* Prev Button */}
            <button
              onClick={showPrev}
              className="absolute left-4 sm:left-6 text-white/70 hover:text-white p-2.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Previous image"
            >
              <AppIcon name="chevronLeft" size={28} />
            </button>

            {/* Next Button */}
            <button
              onClick={showNext}
              className="absolute right-4 sm:right-6 text-white/70 hover:text-white p-2.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Next image"
            >
              <AppIcon name="chevronRight" size={28} />
            </button>

            {/* Lightbox Image & Details Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[80vh] w-full flex flex-col gap-4 items-center justify-center"
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10">
                <AppImage
                  src={GALLERY_ITEMS[selectedIndex].src}
                  alt={GALLERY_ITEMS[selectedIndex].title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="text-center text-white space-y-1 mt-2">
                <p className="text-[10px] font-bold tracking-widest uppercase text-brand-accent">
                  {GALLERY_ITEMS[selectedIndex].category}
                </p>
                <h3 className="font-serif text-lg font-bold">
                  {GALLERY_ITEMS[selectedIndex].title}
                </h3>
                <p className="text-[11px] text-white/60">
                  Image {selectedIndex + 1} of {GALLERY_ITEMS.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
