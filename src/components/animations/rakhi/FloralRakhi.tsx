'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface RakhiProps {
  creatorName: string;
  recipientName: string;
}

interface Petal {
  id: number;
  size: number;
  duration: number;
  delay: number;
  spin: number;
  left: string;
  x: number;
  rotations: number[];
}

export default function FloralRakhi({ creatorName, recipientName }: RakhiProps) {
  const [petals, setPetals] = useState<Petal[]>([]);

  // Generate random petals on client mount to maintain pure rendering
  useEffect(() => {
    const generated = Array.from({ length: 15 }).map((_, i) => {
      const spin = Math.random() * 360;
      return {
        id: i,
        size: Math.random() * 12 + 8,
        duration: Math.random() * 6 + 5,
        delay: Math.random() * 3,
        spin,
        left: `${Math.random() * 100}%`,
        x: Math.random() * 100 - 50,
        rotations: [spin, spin + 360],
      };
    });
    const timer = setTimeout(() => {
      setPetals(generated);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center bg-gradient-to-tr from-soft-rose via-[#FFF0F2] to-[#FFEBEF] text-[#4A0E17] overflow-hidden p-6 rounded-3xl shadow-lg border border-primary-red/5">
      {/* Floating Flower Petals */}
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-gradient-to-br from-primary-red/20 to-blush/80 pointer-events-none"
          style={{
            width: p.size,
            height: p.size * 1.5,
            borderRadius: '50% 0 50% 50%',
            left: p.left,
            top: `-10%`,
            rotate: p.spin,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, p.x],
            rotate: p.rotations,
            opacity: [0.8, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}

      {/* Decorative leaf/floral corner ornaments */}
      <div className="absolute top-0 left-0 w-24 h-24 text-primary-red/10 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M0,0 Q50,0 50,50 Q0,50 0,0" />
          <path d="M0,0 Q0,50 50,50 Q50,0 0,0" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center max-w-md w-full">
        {/* Floral Rakhi Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: 'spring',
            stiffness: 50,
            damping: 15,
            delay: 0.3,
          }}
          className="relative w-48 h-48 drop-shadow-[0_8px_16px_rgba(193,18,31,0.15)]"
        >
          {/* Leaves threads */}
          <svg className="absolute w-full h-full overflow-visible pointer-events-none" viewBox="0 0 120 120">
            {/* Thread of leaves */}
            <motion.path
              d="M -30 60 Q 20 40, 60 60 Q 100 80, 150 60"
              fill="transparent"
              stroke="#F8C8D0"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
            />
            <motion.path
              d="M -30 60 Q 20 80, 60 60 Q 100 40, 150 60"
              fill="transparent"
              stroke="#C1121F"
              strokeWidth="1"
              strokeDasharray="2,2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
            />
          </svg>

          {/* Symmetrical flower centerpiece */}
          <svg className="w-full h-full relative z-10" viewBox="0 0 100 100">
            <defs>
              <radialGradient id="flowerGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF" />
                <stop offset="60%" stopColor="#F8C8D0" />
                <stop offset="100%" stopColor="#C1121F" />
              </radialGradient>
            </defs>

            {/* Behind leaves */}
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (i * 360) / 6;
              return (
                <path
                  key={i}
                  d="M 50 15 C 55 35, 45 35, 50 15"
                  fill="#F8C8D0"
                  opacity="0.5"
                  transform={`rotate(${angle + 30} 50 50)`}
                />
              );
            })}

            {/* Lotus-style petals */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 360) / 12;
              return (
                <path
                  key={i}
                  d="M 50 20 Q 56 36, 50 50 Q 44 36, 50 20"
                  fill="url(#flowerGrad)"
                  transform={`rotate(${angle} 50 50)`}
                />
              );
            })}

            {/* Inner yellow/gold floral ring */}
            <circle cx="50" cy="50" r="18" fill="#FFF9F6" stroke="#D4AF37" strokeWidth="2" />

            {/* Stamens */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 360) / 8;
              return (
                <g key={i} transform={`rotate(${angle} 50 50)`}>
                  <line x1="50" y1="36" x2="50" y2="48" stroke="#D4AF37" strokeWidth="1" />
                  <circle cx="50" cy="35" r="1.5" fill="#D4AF37" />
                </g>
              );
            })}

            {/* Center soft rose bud */}
            <circle cx="50" cy="50" r="10" fill="#C1121F" />
            <circle cx="50" cy="50" r="6" fill="#F8C8D0" />
            <circle cx="50" cy="50" r="3" fill="#FFF" />
          </svg>
        </motion.div>

        {/* Soft typography */}
        <div className="mt-8 text-center space-y-2">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-2xl md:text-3xl font-extrabold text-[#5C0011] font-serif"
          >
            Happy Raksha Bandhan, {recipientName} 🌸
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.2 }}
            className="text-sm italic text-text-secondary"
          >
            A sweet surprise with love from {creatorName}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
