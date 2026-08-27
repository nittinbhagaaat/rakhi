'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface RakhiProps {
  creatorName: string;
  recipientName: string;
}

interface Star {
  id: number;
  size: number;
  duration: number;
  delay: number;
  left: string;
  top: string;
  glow: boolean;
}

export default function MagicalRakhi({ creatorName, recipientName }: RakhiProps) {
  const [stars, setStars] = useState<Star[]>([]);

  // Generate random stars on client mount to maintain pure rendering
  useEffect(() => {
    const generated = Array.from({ length: 30 }).map((_, i) => {
      const size = Math.random() * 2 + 1;
      return {
        id: i,
        size,
        duration: Math.random() * 2 + 1.5,
        delay: Math.random() * 2,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        glow: size > 1.8,
      };
    });
    const timer = setTimeout(() => {
      setStars(generated);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center bg-gradient-to-b from-[#1C0005] via-wine-red to-[#0C0002] text-white overflow-hidden p-6 rounded-3xl shadow-2xl">
      {/* Dark Magical Sky with Sparkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            width: star.size,
            height: star.size,
            left: star.left,
            top: star.top,
            boxShadow: star.glow ? '0 0 8px rgba(255,255,255,0.8)' : 'none',
          }}
          animate={{
            opacity: [0.1, 1, 0.1],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Aurora / Nebula Glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-[250px] h-[250px] rounded-full bg-[#C1121F]/20 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-[300px] h-[300px] rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center justify-center max-w-md w-full">
        {/* Glowing constellation/star Rakhi */}
        <motion.div
          initial={{ opacity: 0, scale: 0.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 30,
            damping: 10,
            delay: 0.5,
          }}
          className="relative w-48 h-48 drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]"
        >
          {/* Animated Orbit line */}
          <svg className="absolute w-full h-full overflow-visible pointer-events-none" viewBox="0 0 100 100">
            <motion.path
              d="M 10 50 A 40 40 0 1 0 90 50 A 40 40 0 1 0 10 50"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.8"
              strokeDasharray="4 4"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '50px 50px' }}
            />
            {/* Thread trail */}
            <motion.path
              d="M -30 50 Q 15 20, 50 50 Q 85 80, 130 50"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.2 }}
            />
            <motion.path
              d="M -30 50 Q 15 80, 50 50 Q 85 20, 130 50"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.4 }}
            />
          </svg>

          {/* Celestial Centerpiece */}
          <svg className="w-full h-full relative z-10" viewBox="0 0 100 100">
            {/* Outer rings */}
            <circle cx="50" cy="50" r="38" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.3" />
            <circle cx="50" cy="50" r="32" fill="none" stroke="#FFF" strokeWidth="0.5" opacity="0.2" />

            {/* Glowing star rays */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 360) / 8;
              return (
                <g key={i} transform={`rotate(${angle} 50 50)`}>
                  <line x1="50" y1="20" x2="50" y2="40" stroke="#D4AF37" strokeWidth="1" />
                  <circle cx="50" cy="20" r="2.5" fill="#FFF" />
                </g>
              );
            })}

            {/* Nebula Center */}
            <circle cx="50" cy="50" r="22" fill="#5C0011" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="16" fill="rgba(120, 0, 0, 0.7)" />

            {/* Sparkle star geometric paths */}
            <polygon points="50,30 54,46 70,50 54,54 50,70 46,54 30,50 46,46" fill="#FFF9E6" />
            <circle cx="50" cy="50" r="4" fill="#D4AF37" />
          </svg>
        </motion.div>

        {/* Cinematic name reveals and special quote */}
        <div className="mt-8 text-center space-y-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0.8] }}
            transition={{ duration: 2, delay: 1.5 }}
            className="text-xs italic tracking-wider text-soft-rose/70 uppercase"
          >
            Some bonds don&apos;t need an explanation. ❤️
          </motion.p>

          <div className="space-y-1">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2.2, ease: 'easeOut' }}
              className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-soft-gold via-white to-soft-gold font-sans"
            >
              Happy Rakhi, {recipientName}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 3.0 }}
              className="text-xs uppercase tracking-widest text-soft-rose font-bold"
            >
              Sent magically by {creatorName}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
