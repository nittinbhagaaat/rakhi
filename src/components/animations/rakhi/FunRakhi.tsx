'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface RakhiProps {
  creatorName: string;
  recipientName: string;
}

export default function FunRakhi({ creatorName, recipientName }: RakhiProps) {
  useEffect(() => {
    // Fire confetti on template reveal
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#C1121F', '#F8C8D0', '#D4AF37'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#C1121F', '#F8C8D0', '#D4AF37'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    const timer = setTimeout(() => {
      frame();
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center bg-gradient-to-r from-[#FFEBEF] via-white to-[#FFEBEF] text-text-primary overflow-hidden p-6 rounded-3xl shadow-lg border-4 border-dashed border-primary-red/10">
      {/* Abstract floating circles/memes (redesigned for perfect alignment & premium feel) */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-6 w-16 h-16 rounded-full border-2 border-dashed border-primary-red/30 bg-soft-rose/40 flex flex-col items-center justify-center font-black text-[11px] text-primary-red select-none shadow-xs rotate-[-8deg] leading-none"
      >
        <span>WOW!</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-2 right-6 w-16 h-16 rounded-full border-2 border-dashed border-primary-red/30 bg-soft-rose/40 flex flex-col items-center justify-center font-black text-[10px] text-primary-red select-none shadow-xs rotate-[8deg] leading-none space-y-0.5"
      >
        <span>100%</span>
        <span>COOL</span>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center max-w-md w-full">
        {/* Playful certified badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
          className="bg-primary-red text-white text-xs font-extrabold uppercase px-3 py-1 rounded-full shadow-md z-20 -mb-4 flex items-center gap-1 select-none"
        >
          Officially certified 🏆
        </motion.div>

        <motion.div
          initial={{ scale: 0.1, y: 100 }}
          animate={{ scale: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 10,
            delay: 0.4,
          }}
          whileHover={{ scale: 1.1, rotate: 10 }}
          className="relative w-44 h-44 cursor-pointer select-none drop-shadow-[0_12px_20px_rgba(193,18,31,0.25)]"
        >
          {/* Fun/Playful vector design */}
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* Playful strings */}
            <path d="M -20 50 Q 20 65, 50 50 Q 80 35, 120 50" fill="none" stroke="#C1121F" strokeWidth="4" strokeLinecap="round" />
            <path d="M -20 50 Q 20 35, 50 50 Q 80 65, 120 50" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />

            {/* Main bouncy flower */}
            <rect x="25" y="25" width="50" height="50" rx="15" fill="#C1121F" transform="rotate(45 50 50)" />
            <rect x="27" y="27" width="46" height="46" rx="13" fill="#D4AF37" transform="rotate(45 50 50)" />
            <rect x="31" y="31" width="38" height="38" rx="10" fill="#FFF9F6" transform="rotate(45 50 50)" />

            {/* Cute Smiley Center */}
            <circle cx="50" cy="50" r="14" fill="#C1121F" />
            {/* Eyes */}
            <circle cx="45" cy="47" r="2" fill="#FFF" />
            <circle cx="55" cy="47" r="2" fill="#FFF" />
            {/* Smile */}
            <path d="M 44 53 Q 50 58, 56 53" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Sibling copy text */}
        <div className="mt-8 text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.2, type: 'spring' }}
            className="text-lg font-black text-primary-red uppercase tracking-wider bg-soft-rose/80 border border-primary-red/10 px-4 py-2 rounded-2xl inline-block"
          >
            Best Sibling Ever 🏆
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="text-2xl md:text-3xl font-extrabold text-text-primary"
          >
            Happy Rakhi, {recipientName}! 🎉
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.0 }}
            className="text-sm font-semibold text-text-secondary"
          >
            Sent with lots of love & teasing by {creatorName} 😂❤️
          </motion.p>
        </div>
      </div>
    </div>
  );
}
