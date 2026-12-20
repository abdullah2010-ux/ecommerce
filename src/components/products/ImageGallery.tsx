import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, productName }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = images[selectedIndex] || images[0];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 w-full">
      {/* Thumbnail Bar */}
      {images.length > 1 && (
        <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto max-h-[600px] py-1 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative flex-shrink-0 w-20 aspect-[4/5] rounded-lg overflow-hidden border-2 transition-all ${
                selectedIndex === idx
                  ? 'border-black opacity-100 shadow-md'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`${productName} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Main Image Stage */}
      <div className="relative flex-1 aspect-[4/5] bg-[#f4f2fd] rounded-2xl overflow-hidden border border-[#e2e2e4]/50 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedIndex}
            src={activeImage}
            alt={productName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass-panel hover:bg-black hover:text-white transition-colors opacity-0 group-hover:opacity-100 text-black shadow-md"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass-panel hover:bg-black hover:text-white transition-colors opacity-0 group-hover:opacity-100 text-black shadow-md"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Zoom trigger */}
        <button
          onClick={() => setIsZoomed(true)}
          className="absolute top-4 right-4 p-2.5 rounded-full glass-panel hover:bg-black hover:text-white transition-colors text-black shadow-md"
          title="Zoom image"
        >
          <Maximize2 size={18} />
        </button>
      </div>

      {/* Fullscreen Zoom Modal */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={activeImage}
            alt={productName}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute top-6 right-6 text-white text-sm font-medium tracking-widest uppercase bg-white/20 hover:bg-white/40 px-4 py-2 rounded-full backdrop-blur-md"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};
