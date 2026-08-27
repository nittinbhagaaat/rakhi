'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift, ArrowRight, RotateCcw } from 'lucide-react';

import RakhiReveal from '@/components/animations/rakhi/RakhiReveal';
import VirtualGifts from '@/components/gifts/VirtualGifts';
import MemoryStack from '@/components/memories/MemoryStack';
import EnvelopeReveal from '@/components/surprise/EnvelopeReveal';
import Button from '@/components/ui/Button';

interface RecipientJourneyProps {
  mockData: {
    creator: { name: string };
    recipient: { name: string; type: 'brother' | 'sister' };
    note: string;
    rakhiTemplate: 'classic' | 'golden' | 'floral' | 'fun' | 'magical';
    virtualGift: 'flower' | 'chocolate' | 'award' | 'crown' | 'mystery' | 'wish-star';
    photos: Array<{ url: string; order: number; alt?: string }>;
    status: string;
  };
  onReplay?: () => void;
}

export default function RecipientJourney({ mockData, onReplay }: RecipientJourneyProps) {
  // Scenes:
  // 0: Welcome Screen
  // 1: Anticipation
  // 2: Rakhi Reveal
  // 3: Virtual Gift
  // 4: Memory Album (skipped if empty)
  // 5: Final Envelope Letter
  // 6: Final Credits Ending
  const [scene, setScene] = useState(0);
  const [giftOpened, setGiftOpened] = useState(false);

  const hasPhotos = mockData.photos && mockData.photos.length > 0;

  // Scene 1: Anticipation transitions to Scene 2 automatically
  useEffect(() => {
    if (scene === 1) {
      const timer = setTimeout(() => {
        setScene(2);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [scene]);

  const handleNext = () => {
    if (scene === 2) {
      setScene(3);
    } else if (scene === 3) {
      if (hasPhotos) {
        setScene(4);
      } else {
        setScene(5);
      }
    } else if (scene === 4) {
      setScene(5);
    } else if (scene === 5) {
      setScene(6);
    }
  };

  const handleReplay = () => {
    setGiftOpened(false);
    setScene(1);
    if (onReplay) onReplay();
  };

  return (
    <div className="h-screen max-h-screen bg-warm-ivory text-text-primary flex flex-col justify-between items-center relative overflow-hidden select-none">
      
      {/* Cinematic dark overlay background for Magical theme when showing Rakhi */}
      <div
        className={`absolute inset-0 transition-colors duration-1000 pointer-events-none ${
          scene >= 1 && scene <= 2 && mockData.rakhiTemplate === 'magical'
            ? 'bg-[#1C0005] z-0'
            : scene >= 1 && scene <= 2 && mockData.rakhiTemplate === 'golden'
            ? 'bg-[#4A000A] z-0'
            : 'bg-transparent z-0'
        }`}
      />
      {/* Floating background decorative elements (faded out during cinematic Rakhi reveal) */}
      <div
        className={`absolute inset-0 pointer-events-none select-none z-0 transition-opacity duration-1000 ${
          scene >= 1 && scene <= 2 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Floating Cloud Left (Soft Blush Pink - Darker) */}
        <motion.svg
          className="absolute top-[8%] left-[-4%] w-36 h-20 opacity-[0.8] text-soft-rose"
          animate={{ x: [0, 30, 0], y: [0, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 120 80"
        >
          <path d="M20,50 Q10,40 25,30 Q35,10 60,20 Q80,5 95,25 Q115,30 100,55 Z" fill="currentColor" />
        </motion.svg>

        {/* Floating Cloud Right (Soft Blush Pink - Darker) */}
        <motion.svg
          className="absolute bottom-[18%] right-[-6%] w-44 h-24 opacity-[0.8] text-soft-rose"
          animate={{ x: [0, -30, 0], y: [0, -8, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          viewBox="0 0 120 80"
        >
          <path d="M20,50 Q10,40 25,30 Q35,10 60,20 Q80,5 95,25 Q115,30 100,55 Z" fill="currentColor" />
        </motion.svg>

        {/* NEW Floating Cloud Top Right */}
        <motion.svg
          className="absolute top-[4%] right-[-2%] w-28 h-16 opacity-[0.7] text-soft-rose"
          animate={{ x: [0, -20, 0], y: [0, 6, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          viewBox="0 0 120 80"
        >
          <path d="M20,50 Q10,40 25,30 Q35,10 60,20 Q80,5 95,25 Q115,30 100,55 Z" fill="currentColor" />
        </motion.svg>

        {/* NEW Floating Cloud Bottom Left */}
        <motion.svg
          className="absolute bottom-[22%] left-[-5%] w-32 h-18 opacity-[0.7] text-soft-rose"
          animate={{ x: [0, 22, 0], y: [0, -6, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          viewBox="0 0 120 80"
        >
          <path d="M20,50 Q10,40 25,30 Q35,10 60,20 Q80,5 95,25 Q115,30 100,55 Z" fill="currentColor" />
        </motion.svg>

        {/* Floating Golden Rakhi Top Right (Gold Accent - Highly Visible) */}
        <motion.svg
          className="absolute top-[16%] right-[6%] w-16 h-16 opacity-[0.65] text-gold"
          animate={{ y: [0, -15, 0], rotate: 360 }}
          transition={{ y: { duration: 8, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 45, repeat: Infinity, ease: 'linear' } }}
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="3.5" strokeDasharray="5 5" fill="none" />
          <circle cx="50" cy="50" r="26" stroke="currentColor" strokeWidth="2.5" fill="none" />
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d="M50,18 C46,32 54,32 50,18"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="8" fill="currentColor" />
        </motion.svg>

        {/* Floating Crimson Rakhi Bottom Left (Crimson Red - Highly Visible) */}
        <motion.svg
          className="absolute bottom-[12%] left-[4%] w-20 h-20 opacity-[0.45] text-primary-red"
          animate={{ y: [0, 20, 0], rotate: -360 }}
          transition={{ y: { duration: 10, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 55, repeat: Infinity, ease: 'linear' } }}
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="3.5" fill="none" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="50"
              x2="50"
              y2="20"
              stroke="currentColor"
              strokeWidth="3.5"
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" strokeWidth="4" />
          <circle cx="50" cy="50" r="6" fill="currentColor" />
        </motion.svg>

        {/* NEW Floating Golden Rakhi Middle Left (Gold Accent) */}
        <motion.svg
          className="absolute top-[32%] left-[2%] w-14 h-14 opacity-[0.55] text-gold"
          animate={{ y: [0, -12, 0], rotate: 360 }}
          transition={{ y: { duration: 9, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 40, repeat: Infinity, ease: 'linear' } }}
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
          <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1.5" fill="none" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path
              key={i}
              d="M50,20 C47,32 53,32 50,20"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              transform={`rotate(${i * 60} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="6" fill="currentColor" />
        </motion.svg>

        {/* NEW Floating Crimson Rakhi Middle Right (Crimson Red) */}
        <motion.svg
          className="absolute top-[48%] right-[3%] w-14 h-14 opacity-[0.35] text-primary-red"
          animate={{ y: [0, 15, 0], rotate: -360 }}
          transition={{ y: { duration: 11, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 48, repeat: Infinity, ease: 'linear' } }}
          viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="2.5" fill="none" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="50"
              x2="50"
              y2="22"
              stroke="currentColor"
              strokeWidth="2.5"
              transform={`rotate(${i * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
        </motion.svg>

        {/* Floating Rose Orb Left */}
        <motion.div
          className="absolute top-[42%] left-[10%] w-8 h-8 rounded-full bg-soft-rose border border-primary-red/30 shadow-xs"
          animate={{ y: [0, -25, 0], scale: [1, 1.12, 1], opacity: [0.7, 0.95, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Floating Gold Orb Right */}
        <motion.div
          className="absolute top-[58%] right-[12%] w-12 h-12 rounded-full bg-gold/45 border border-gold/50 shadow-xs"
          animate={{ y: [0, 25, 0], scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        {/* NEW Floating Rose Orb Bottom Center-Left */}
        <motion.div
          className="absolute bottom-[8%] left-[28%] w-8 h-8 rounded-full bg-soft-rose border border-primary-red/30 shadow-xs"
          animate={{ y: [0, -18, 0], scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />

        {/* NEW Floating Gold Orb Top Center-Right */}
        <motion.div
          className="absolute top-[10%] right-[35%] w-7 h-7 rounded-full bg-gold/40 border border-gold/45 shadow-xs"
          animate={{ y: [0, 16, 0], scale: [1, 1.12, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />

        {/* Small floating particles */}
        <motion.div
          className="absolute top-[6%] right-[28%] w-5 h-5 rounded-full bg-soft-rose/95 border border-primary-red/35"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
        <motion.div
          className="absolute bottom-[35%] left-[25%] w-4 h-4 rounded-full bg-gold/60 border border-gold/40"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        />
        <motion.div
          className="absolute bottom-[10%] right-[28%] w-5 h-5 rounded-full bg-soft-rose/90 border border-primary-red/30"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        />
        <motion.div
          className="absolute top-[24%] left-[18%] w-4 h-4 rounded-full bg-gold/50 border border-gold/30"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
        />
      </div>
      {/* Header (hidden in transition / screen modes) */}
      <header className="w-full max-w-xl mx-auto px-6 py-3 md:py-6 flex justify-between items-center z-10 shrink-0">
        <div className="flex items-center gap-1">
          <Heart className="w-4 h-4 text-primary-red fill-primary-red" />
          <span className="text-sm font-black tracking-tight text-[#5C0011]">
            Rakhi<span className="text-primary-red">Surprise</span>
          </span>
        </div>
        {scene > 0 && scene < 6 && (
          <span className="text-xs font-bold text-text-muted bg-white/70 backdrop-blur px-2.5 py-1 rounded-full border border-primary-red/5">
            Scene {scene === 4 && !hasPhotos ? 4 : scene} of {hasPhotos ? 6 : 5}
          </span>
        )}
      </header>

      {/* Main Reveal Container */}
      <main className="flex-1 w-full max-w-md mx-auto px-6 flex items-center justify-center z-10">
        <AnimatePresence mode="wait">
          
          {/* SCENE 0: OPENING SCREEN */}
          {scene === 0 && (
            <motion.div
              key="scene0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-8 py-10 w-full"
            >
              <div className="flex justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.08, 1],
                    rotate: [0, -3, 3, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-24 h-24 bg-gradient-to-br from-primary-red to-deep-crimson rounded-[22px] flex items-center justify-center shadow-lg relative border border-primary-red/20 overflow-visible"
                >
                  {/* Gold Ribbon horizontal */}
                  <div className="absolute inset-x-0 h-3 bg-gold shadow-sm pointer-events-none" />
                  {/* Gold Ribbon vertical */}
                  <div className="absolute inset-y-0 w-3 bg-gold shadow-sm pointer-events-none" />

                  {/* Realistic SVG Bow at the center intersection */}
                  <svg className="w-12 h-12 absolute z-20 pointer-events-none drop-shadow-sm" viewBox="0 0 60 60">
                    <defs>
                      <linearGradient id="bowGradSmall" x1="0" y1="0" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF2CC" />
                        <stop offset="30%" stopColor="#F4E3B2" />
                        <stop offset="70%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#AA820A" />
                      </linearGradient>
                    </defs>
                    {/* Left bow loop */}
                    <path d="M30,30 C15,15 10,25 22,28 C22,28 27,29 30,30" fill="url(#bowGradSmall)" stroke="#AA820A" strokeWidth="0.5" />
                    <path d="M30,30 C18,20 15,26 23,28" fill="none" stroke="#FFF2CC" strokeWidth="0.8" opacity="0.6" />

                    {/* Right bow loop */}
                    <path d="M30,30 C45,15 50,25 38,28 C38,28 33,29 30,30" fill="url(#bowGradSmall)" stroke="#AA820A" strokeWidth="0.5" />
                    <path d="M30,30 C42,20 45,26 37,28" fill="none" stroke="#FFF2CC" strokeWidth="0.8" opacity="0.6" />

                    {/* Left ribbon tail */}
                    <path d="M30,30 C20,38 18,48 15,50 C18,48 24,42 30,30" fill="url(#bowGradSmall)" stroke="#AA820A" strokeWidth="0.5" />

                    {/* Right ribbon tail */}
                    <path d="M30,30 C40,38 42,48 45,50 C42,48 36,42 30,30" fill="url(#bowGradSmall)" stroke="#AA820A" strokeWidth="0.5" />

                    {/* Center Knot */}
                    <circle cx="30" cy="30" r="5.5" fill="url(#bowGradSmall)" stroke="#AA820A" strokeWidth="0.5" />
                    <circle cx="28.5" cy="28.5" r="2" fill="#FFF" opacity="0.4" />
                  </svg>
                </motion.div>
              </div>

              <div className="space-y-3">
                <h2 className="text-3xl font-black text-[#5C0011]">
                  A surprise is waiting for you... 🎁
                </h2>
                <p className="text-sm font-semibold text-text-secondary">
                  Made by <span className="text-primary-red font-bold">{mockData.creator.name}</span>, with love ❤️
                </p>
              </div>

              <div className="pt-4">
                <Button
                  variant="primary"
                  onClick={() => setScene(1)}
                  className="w-full py-4 text-base font-bold shadow-md hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <span>Open My Surprise</span>
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* SCENE 1: ANTICIPATION */}
          {scene === 1 && (
            <motion.div
              key="scene1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-6 py-10 w-full"
            >
              <div className="flex justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-primary-red/20 border-t-primary-red animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-text-secondary animate-pulse">
                Something special is coming...
              </h3>
            </motion.div>
          )}

          {/* SCENE 2: RAKHI REVEAL */}
          {scene === 2 && (
            <motion.div
              key="scene2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center justify-between"
            >
              <div className="w-full">
                <RakhiReveal
                  template={mockData.rakhiTemplate}
                  creatorName={mockData.creator.name}
                  recipientName={mockData.recipient.name}
                />
              </div>

              {/* Reveal bottom button after delay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.5 }}
                className="w-full mt-6 flex justify-center"
              >
                <Button
                  variant="primary"
                  onClick={handleNext}
                  className="w-full sm:w-auto font-bold flex items-center justify-center gap-2 shadow"
                >
                  <span>Open Sibling Gift</span>
                  <Gift className="w-4 h-4" />
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* SCENE 3: VIRTUAL GIFT */}
          {scene === 3 && (
            <motion.div
              key="scene3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full flex flex-col items-center space-y-6"
            >
              <div className="text-center space-y-1">
                <h3 className="text-2xl font-black text-[#5C0011]">
                  {mockData.creator.name} has a gift for you 🎁
                </h3>
                <p className="text-sm font-semibold text-text-secondary">
                  Tap the package to unwrap it!
                </p>
              </div>

              <div
                className="w-full"
                onClick={() => {
                  if (!giftOpened) {
                    setGiftOpened(true);
                  }
                }}
              >
                <VirtualGifts giftType={mockData.virtualGift} recipientName={mockData.recipient.name} />
              </div>

              {/* Reveal bottom button when gift is opened */}
              {giftOpened && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex justify-center pt-2"
                >
                  <Button
                    variant="primary"
                    onClick={handleNext}
                    className="w-full flex items-center justify-center gap-2 shadow"
                  >
                    <span>{hasPhotos ? 'See Memories 📸' : 'Read Personal Note 💌'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* SCENE 4: OPTIONAL MEMORIES */}
          {scene === 4 && hasPhotos && (
            <motion.div
              key="scene4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full flex flex-col items-center space-y-6"
            >
              <div className="text-center space-y-1">
                <h3 className="text-2xl font-black text-[#5C0011]">
                  And some memories to keep close... 📸
                </h3>
                <p className="text-sm font-semibold text-text-secondary">
                  Tap card stack to shuffle
                </p>
              </div>

              <div className="w-full">
                <MemoryStack photos={mockData.photos} onComplete={handleNext} />
              </div>
            </motion.div>
          )}

          {/* SCENE 5: ENVELOPE / NOTE REVEAL */}
          {scene === 5 && (
            <motion.div
              key="scene5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <EnvelopeReveal
                note={mockData.note}
                creatorName={mockData.creator.name}
                recipientName={mockData.recipient.name}
                onComplete={handleNext}
              />
            </motion.div>
          )}

          {/* SCENE 6: FINAL ENDING */}
          {scene === 6 && (
            <motion.div
              key="scene6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-8 py-10 w-full"
            >
              <div className="flex justify-center text-primary-red">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Heart className="w-16 h-16 fill-primary-red" />
                </motion.div>
              </div>

              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-black text-[#5C0011]">
                  No matter how much we fight...
                </h2>
                <p className="text-lg md:text-xl font-bold text-text-secondary">
                  You&apos;ll always be an important part of my life. ❤️
                </p>
                <h3 className="text-2xl font-black text-primary-red pt-4">
                  Happy Raksha Bandhan, {mockData.recipient.name}! 🎀
                </h3>
              </div>

              <div className="pt-6 space-y-4">
                <Button
                  variant="secondary"
                  onClick={handleReplay}
                  className="w-full flex items-center justify-center gap-2 border border-primary-red/10 py-3.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Replay Surprise</span>
                </Button>

                <p className="text-[10px] font-bold text-text-muted select-none uppercase tracking-wider">
                  Made with ❤️ using Rakhi Surprise
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer (hidden in transition / screen modes) */}
      <footer className="w-full py-2 md:py-4 text-center text-[10px] font-bold text-text-muted shrink-0 select-none">
        Rakhi Surprise © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
