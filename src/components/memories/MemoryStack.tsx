'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCw, Heart } from 'lucide-react';
import Button from '../ui/Button';

interface PhotoItem {
  url: string;
  order: number;
  alt?: string;
}

interface MemoryStackProps {
  photos: PhotoItem[];
  onComplete: () => void;
}

export default function MemoryStack({ photos, onComplete }: MemoryStackProps) {
  // Sort photos by their order
  const sortedPhotos = [...photos].sort((a, b) => a.order - b.order);
  
  // We track the index of the top card (we show cards from top to bottom)
  // To swipe them away, we can track how many cards have been swiped.
  const [swipedCount, setSwipedCount] = useState(0);

  const total = sortedPhotos.length;
  const activePhotos = sortedPhotos.slice(swipedCount);

  const handleSwipe = () => {
    if (swipedCount < total - 1) {
      setSwipedCount((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto p-4">
      {/* Memory counter badge */}
      <div className="mb-6 bg-soft-rose/60 border border-primary-red/10 px-4 py-1.5 rounded-full text-xs font-bold text-primary-red flex items-center gap-1.5 shadow-sm">
        <Heart className="w-3.5 h-3.5 fill-primary-red animate-pulse" />
        <span>Memory {Math.min(swipedCount + 1, total)} of {total}</span>
      </div>

      {/* Polaroid cards stack container */}
      <div className="relative w-full aspect-[3/4] max-w-[320px] flex items-center justify-center min-h-[300px] md:min-h-[360px]">
        <AnimatePresence>
          {activePhotos.map((photo, index) => {
            // We want the top card to be index 0 in activePhotos.
            // Cards underneath will have slight offsets and scales.
            const isTop = index === 0;
            const depth = Math.min(index, 2); // only offset the next 2 cards
            
            // Fixed rotation offsets based on index to keep rendering stable
            const rotations = [-6, 4, -3, 5, -2, 3];
            const rot = rotations[photo.order % rotations.length];
            const displayRotation = isTop ? rot : rot + depth * 3;
            const displayScale = 1 - depth * 0.05;
            const displayY = depth * 12;

            return (
              <motion.div
                key={photo.url}
                style={{
                  zIndex: total - photo.order,
                  transformOrigin: 'bottom center',
                }}
                initial={isTop ? { scale: 0.8, opacity: 0 } : false}
                animate={{
                  scale: displayScale,
                  y: displayY,
                  rotate: displayRotation,
                  opacity: 1,
                }}
                exit={{
                  x: 350,
                  rotate: displayRotation + 30,
                  opacity: 0,
                  scale: 0.9,
                  transition: { duration: 0.5, ease: 'easeInOut' },
                }}
                className={`absolute w-full bg-white p-4 pb-12 shadow-lg border border-text-muted/10 rounded-xl cursor-pointer select-none`}
                onClick={isTop ? handleSwipe : undefined}
              >
                {/* Image aspect ratio container */}
                <div className="w-full aspect-square bg-[#FDF9F6] relative overflow-hidden rounded border border-text-muted/5 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.url}
                    alt={photo.alt || `Memory ${photo.order + 1}`}
                    className="w-full h-full object-cover pointer-events-none"
                    loading="lazy"
                  />
                </div>

                {/* Sibling caption or page indicator */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-text-muted">
                  <span className="font-serif italic text-sm text-text-secondary">
                    Our Sweet Memory ❤️
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider uppercase font-sans">
                    #{photo.order + 1}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Empty state when all cards are swiped */}
        {activePhotos.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center p-6 space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-soft-rose flex items-center justify-center text-primary-red">
              <Heart className="w-8 h-8 fill-primary-red" />
            </div>
            <h4 className="text-lg font-bold text-text-primary">
              All memories viewed!
            </h4>
            <p className="text-xs text-text-muted max-w-xs">
              Tap below to see the final heart-to-heart message.
            </p>
          </motion.div>
        )}
      </div>

      {/* Manual next button for helpers/clarity */}
      <div className="mt-8">
        <Button variant="secondary" onClick={handleSwipe} className="flex items-center gap-2">
          <span>{swipedCount < total - 1 ? 'Next Memory' : 'Continue'}</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="mt-3 text-center flex items-center gap-1.5 text-xs text-text-muted select-none">
        <RotateCw className="w-3.5 h-3.5" />
        <span>Tap any card to swipe it away</span>
      </div>
    </div>
  );
}
