'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Crown, Trophy } from 'lucide-react';

interface VirtualGiftProps {
  giftType: 'flower' | 'chocolate' | 'award' | 'crown' | 'mystery' | 'wish-star';
  recipientName: string;
}

export default function VirtualGifts({ giftType, recipientName }: VirtualGiftProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  // Gift Content Renderers
  const renderGiftContent = () => {
    switch (giftType) {
      case 'flower':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Blooming Lily SVG */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 100 120">
                <defs>
                  {/* Soft cream-to-pink gradient for Lily petals */}
                  <linearGradient id="lilyPetalGrad" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#FFE5E8" />
                    <stop offset="60%" stopColor="#F8C8D0" />
                    <stop offset="100%" stopColor="#FFF9F6" />
                  </linearGradient>
                </defs>

                {/* Green Stem */}
                <motion.path
                  d="M50,110 L50,55"
                  stroke="#16A34A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />

                {/* Left Leaf */}
                <motion.path
                  d="M50,85 Q30,75 22,80 Q34,92 50,85"
                  fill="#15803D"
                  stroke="#166534"
                  strokeWidth="0.5"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  style={{ transformOrigin: '50px 85px' }}
                />

                {/* Right Leaf */}
                <motion.path
                  d="M50,72 Q70,62 78,67 Q66,79 50,72"
                  fill="#15803D"
                  stroke="#166534"
                  strokeWidth="0.5"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1.0, duration: 0.5 }}
                  style={{ transformOrigin: '50px 72px' }}
                />

                {/* Lily Petals Group (Blooming Animation) */}
                <motion.g
                  initial={{ scale: 0, rotate: -35 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 70,
                    damping: 12,
                    delay: 0.6,
                  }}
                  style={{ transformOrigin: '50px 55px' }}
                >
                  {/* 6 Elegant Lilies Petals */}
                  {Array.from({ length: 6 }).map((_, i) => {
                    const angle = i * 60;
                    return (
                      <path
                        key={i}
                        d="M50,55 Q40,30 50,12 Q60,30 50,55"
                        fill="url(#lilyPetalGrad)"
                        stroke="#F8C8D0"
                        strokeWidth="0.8"
                        transform={`rotate(${angle} 50 55)`}
                      />
                    );
                  })}
                </motion.g>

                {/* Lily Stamens & Center (Appears after petals bloom) */}
                <motion.g
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 90,
                    damping: 15,
                    delay: 1.4,
                  }}
                  style={{ transformOrigin: '50px 55px' }}
                >
                  {/* Outer stamens sitting between petals */}
                  {Array.from({ length: 6 }).map((_, i) => {
                    const angle = i * 60 + 30;
                    return (
                      <g key={i} transform={`rotate(${angle} 50 55)`}>
                        <line x1="50" y1="55" x2="50" y2="34" stroke="#D4AF37" strokeWidth="1.5" />
                        <ellipse cx="50" cy="32" rx="3.5" ry="1.5" fill="#780000" />
                      </g>
                    );
                  })}

                  {/* Center Pistil */}
                  <circle cx="50" cy="55" r="5" fill="#22C55E" />
                  <circle cx="50" cy="55" r="2" fill="#FFF" opacity="0.5" />
                </motion.g>
              </svg>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="text-lg font-bold text-[#5C0011]"
            >
              Forever Lily 🪷
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="text-sm font-medium text-text-secondary max-w-xs"
            >
              Some things become more beautiful with time. Just like our bond. ❤️
            </motion.p>
          </div>
        );

      case 'chocolate':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Box of Chocolates */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
              className="w-40 h-32 relative bg-[#5C0011] rounded-2xl p-3 border-2 border-gold/40 flex flex-wrap gap-2 justify-center items-center shadow-lg"
            >
              {/* Cover lid flying off */}
              <motion.div
                initial={{ y: 0, rotate: 0, opacity: 1 }}
                animate={{ y: -60, rotate: -15, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute inset-0 bg-[#C1121F] rounded-2xl border-2 border-gold flex items-center justify-center font-bold text-white text-xs"
              >
                🍫 Premium Chocolates
              </motion.div>

              {/* Individual Chocolates */}
              {Array.from({ length: 6 }).map((_, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + idx * 0.1, type: 'spring' }}
                  className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3D1D16] to-[#1C0F0C] border border-orange-950 flex items-center justify-center text-xs shadow-inner"
                  title="Choc"
                >
                  {idx % 2 === 0 ? '🍬' : '🍩'}
                </motion.div>
              ))}
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 }}
              className="text-lg font-bold text-[#5C0011]"
            >
              Unlimited Chocolates 🍫
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.1 }}
              className="text-sm font-medium text-text-secondary max-w-xs"
            >
              Unlimited virtual chocolates because I still don&apos;t trust you with my real ones. 😂
            </motion.p>
          </div>
        );

      case 'award':
        return (
          <div className="flex flex-col items-center text-center space-y-4 w-full">
            {/* Award Certificate */}
            <motion.div
              initial={{ scale: 0.4, rotate: -5, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 70, delay: 0.4 }}
              className="w-full max-w-[340px] bg-[#FFF9F6] border-4 border-double border-gold p-6 rounded-2xl shadow-xl flex flex-col items-center space-y-3 text-text-primary"
            >
              <Trophy className="w-12 h-12 text-gold animate-bounce" />
              <div className="border-t border-b border-gold/40 py-2 w-full text-center">
                <p className="text-xs uppercase tracking-widest font-black text-text-muted">
                  Official Sibling Certificate
                </p>
                <h3 className="text-2xl font-serif font-black text-[#5C0011] mt-1">
                  {recipientName}
                </h3>
              </div>
              <p className="text-sm font-semibold italic text-text-secondary">
                is officially certified as one of the best siblings ever.
              </p>
              <p className="text-[10px] text-text-muted mt-2">
                *Results are completely unbiased. Probably.*
              </p>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-sm font-bold text-[#5C0011]"
            >
              Best Sibling Award 🏆
            </motion.p>
          </div>
        );

      case 'crown':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Crown animation */}
            <div className="relative w-36 h-28 flex items-center justify-center">
              {/* Recipient text badge */}
              <div className="absolute bottom-0 px-5 py-2 bg-soft-rose rounded-xl border border-primary-red/10 font-bold text-[#5C0011]">
                {recipientName}
              </div>

              {/* Falling crown */}
              <motion.div
                initial={{ y: -80, opacity: 0, rotate: -25 }}
                animate={{ y: -26, opacity: 1, rotate: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 90,
                  damping: 10,
                  delay: 0.6,
                }}
                className="absolute z-10"
              >
                <Crown className="w-16 h-16 text-gold fill-gold/20 filter drop-shadow-[0_4px_6px_rgba(212,175,55,0.4)]" />
              </motion.div>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="text-lg font-bold text-[#5C0011]"
            >
              The Ultimate Sibling 👑
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="text-sm font-medium text-text-secondary"
            >
              Wear it proudly (or at least pretend to be royal today).
            </motion.p>
          </div>
        );

      case 'mystery':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Mystery Box Open SVG */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 116 120">
                <defs>
                  {/* Gold radial gradient for the mystery star glow */}
                  <radialGradient id="mysteryGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="40%" stopColor="#F4E3B2" />
                    <stop offset="100%" stopColor="#D4AF37" />
                  </radialGradient>
                  
                  {/* Crimson gradient for the box front face */}
                  <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C1121F" />
                    <stop offset="100%" stopColor="#780000" />
                  </linearGradient>
                </defs>

                {/* Magic Burst Particles (shooting outwards when open) */}
                <motion.circle
                  cx="36" cy="65" r="2.5" fill="#D4AF37"
                  animate={{ x: -25, y: -45, scale: [0, 1.3, 0], opacity: [0, 1, 0] }}
                  transition={{ delay: 0.5, duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="80" cy="65" r="2.5" fill="#D4AF37"
                  animate={{ x: 25, y: -45, scale: [0, 1.3, 0], opacity: [0, 1, 0] }}
                  transition={{ delay: 0.6, duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="58" cy="60" r="3" fill="#FFE5E8"
                  animate={{ y: -65, x: [-5, 5, -5], scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
                  transition={{ delay: 0.4, duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.circle
                  cx="58" cy="60" r="2" fill="#D4AF37"
                  animate={{ y: -80, x: [5, -5, 5], scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
                  transition={{ delay: 0.8, duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                />

                {/* Glowing Star/Diamond floating upwards */}
                <motion.g
                  initial={{ scale: 0, y: 25, opacity: 0 }}
                  animate={{ scale: 1.2, y: -25, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 70,
                    damping: 10,
                    delay: 0.6,
                  }}
                  style={{ transformOrigin: '58px 60px' }}
                  className="filter drop-shadow-[0_0_12px_rgba(212,175,55,0.7)]"
                >
                  <polygon
                    points="58,30 62,45 77,49 62,53 58,68 54,53 39,49 54,45"
                    fill="url(#mysteryGlow)"
                  />
                  <polygon
                    points="58,38 60,45 67,49 60,53 58,60 56,53 49,49 56,45"
                    fill="#FFF"
                    opacity="0.8"
                  />
                  <circle cx="58" cy="49" r="2.5" fill="#FFF" />
                </motion.g>

                {/* Box Base (stands solid) */}
                <motion.g
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 100, delay: 0.1 }}
                  style={{ transformOrigin: '58px 90px' }}
                >
                  {/* Base shape */}
                  <rect x="34" y="65" width="48" height="38" rx="4" fill="url(#boxGrad)" stroke="#5C0011" strokeWidth="0.8" className="shadow-lg" />
                  
                  {/* Gold ribbon vertical */}
                  <rect x="54" y="65" width="8" height="38" fill="#D4AF37" />
                  <rect x="56" y="65" width="4" height="38" fill="#F4E3B2" opacity="0.6" />
                  
                  {/* Decorative horizontal gold border at bottom */}
                  <rect x="34" y="99" width="48" height="2" fill="#D4AF37" opacity="0.8" />
                </motion.g>

                {/* Box Lid (flies off) */}
                <motion.g
                  initial={{ y: 0, rotate: 0, opacity: 1 }}
                  animate={{ y: -45, rotate: -25, opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                  style={{ transformOrigin: '58px 60px' }}
                >
                  {/* Lid Ribbon Bow */}
                  <path d="M52,60 C46,50 49,46 56,58 C56,58 59,60 56,60" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.5" />
                  <path d="M64,60 C70,50 67,46 60,58 C60,58 57,60 60,60" fill="#D4AF37" stroke="#9A7B1C" strokeWidth="0.5" />
                  <circle cx="58" cy="59" r="2.5" fill="#F4E3B2" />

                  {/* Lid shape */}
                  <rect x="31" y="60" width="54" height="7" rx="2.5" fill="#5C0011" stroke="#D4AF37" strokeWidth="0.8" />
                  <rect x="31" y="62" width="54" height="2.5" fill="#780000" />
                </motion.g>
              </svg>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="text-lg font-bold text-[#5C0011]"
            >
              Mystery Gift Box 🎁
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7 }}
              className="text-sm font-medium text-text-secondary max-w-xs"
            >
              A surprise chosen especially for you ❤️
            </motion.p>
          </div>
        );

      case 'wish-star':
        return (
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Wish Star Glowing SVG */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1.1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 60,
                damping: 10,
                delay: 0.4,
              }}
              className="w-28 h-28 flex items-center justify-center text-gold filter drop-shadow-[0_0_20px_rgba(212,175,55,0.8)]"
            >
              <Star className="w-20 h-20 fill-gold" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="text-lg font-bold text-[#5C0011]"
            >
              Wish Star 🌟
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="text-sm font-semibold text-text-secondary max-w-xs"
            >
              Make a wish. You deserve beautiful things. ❤️
            </motion.p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl border border-primary-red/10 shadow-lg min-h-[320px] md:min-h-[380px] max-w-sm w-full mx-auto relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-radial from-transparent to-soft-rose/25 pointer-events-none" />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center space-y-6 cursor-pointer text-center"
            onClick={handleOpen}
          >
            {/* Animated bouncing closed gift box */}
            <motion.div
              animate={{
                y: [0, -12, 0],
                rotate: [0, -3, 3, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-32 h-32 bg-gradient-to-br from-primary-red to-deep-crimson rounded-3xl flex items-center justify-center relative shadow-lg hover:shadow-xl transition-all border border-primary-red/20 overflow-visible"
            >
              {/* Gold Ribbon horizontal */}
              <div className="absolute inset-x-0 h-4 bg-gold shadow-sm pointer-events-none" />
              {/* Gold Ribbon vertical */}
              <div className="absolute inset-y-0 w-4 bg-gold shadow-sm pointer-events-none" />

              {/* Realistic SVG Bow at the center intersection */}
              <svg className="w-16 h-16 absolute z-20 pointer-events-none drop-shadow-md" viewBox="0 0 60 60">
                <defs>
                  <linearGradient id="bowGrad" x1="0" y1="0" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2CC" />
                    <stop offset="30%" stopColor="#F4E3B2" />
                    <stop offset="70%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#AA820A" />
                  </linearGradient>
                </defs>
                {/* Left bow loop */}
                <path d="M30,30 C15,15 10,25 22,28 C22,28 27,29 30,30" fill="url(#bowGrad)" stroke="#AA820A" strokeWidth="0.5" />
                <path d="M30,30 C18,20 15,26 23,28" fill="none" stroke="#FFF2CC" strokeWidth="0.8" opacity="0.6" />

                {/* Right bow loop */}
                <path d="M30,30 C45,15 50,25 38,28 C38,28 33,29 30,30" fill="url(#bowGrad)" stroke="#AA820A" strokeWidth="0.5" />
                <path d="M30,30 C42,20 45,26 37,28" fill="none" stroke="#FFF2CC" strokeWidth="0.8" opacity="0.6" />

                {/* Left ribbon tail */}
                <path d="M30,30 C20,38 18,48 15,50 C18,48 24,42 30,30" fill="url(#bowGrad)" stroke="#AA820A" strokeWidth="0.5" />

                {/* Right ribbon tail */}
                <path d="M30,30 C40,38 42,48 45,50 C42,48 36,42 30,30" fill="url(#bowGrad)" stroke="#AA820A" strokeWidth="0.5" />

                {/* Center Knot */}
                <circle cx="30" cy="30" r="5.5" fill="url(#bowGrad)" stroke="#AA820A" strokeWidth="0.5" className="filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]" />
                <circle cx="28.5" cy="28.5" r="2" fill="#FFF" opacity="0.4" />
              </svg>
            </motion.div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-text-primary">
                You have a gift waiting! 🎁
              </h3>
              <p className="text-sm font-semibold text-primary-red animate-pulse">
                Tap the box to unwrap it
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="opened"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full flex items-center justify-center z-10"
          >
            {renderGiftContent()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
