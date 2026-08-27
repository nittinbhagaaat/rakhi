'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface RakhiProps {
  creatorName: string;
  recipientName: string;
}

interface Particle {
  id: number;
  size: number;
  duration: number;
  delay: number;
  left: string;
  top: string;
  x: number[];
}

export default function GoldenRakhi({ creatorName, recipientName }: RakhiProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  // Generate random floating particles on client mount to remain pure during render
  useEffect(() => {
    const generated = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 3,
      delay: Math.random() * 2,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      x: [0, Math.random() * 40 - 20, 0],
    }));
    const timer = setTimeout(() => {
      setParticles(generated);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center bg-gradient-to-b from-[#4A000A] via-wine-red to-[#1A0003] text-white overflow-hidden p-6 rounded-3xl shadow-2xl">
      {/* Soft Glow Circles in Background */}
      <div className="absolute w-[300px] h-[300px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Gold Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-soft-gold/60 pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
          }}
          animate={{
            y: [0, -100, 0],
            x: p.x,
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center max-w-md w-full">
        {/* Glowing Circle backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute w-56 h-56 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center blur-sm"
        />

        {/* Premium Golden Rakhi SVG */}
        <motion.div
          initial={{ opacity: 0, scale: 0.2, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 360 }}
          transition={{
            type: 'spring',
            stiffness: 40,
            damping: 12,
            delay: 0.5,
          }}
          className="relative w-48 h-48 drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]"
        >
          <svg className="w-full h-full" viewBox="0 0 120 120">
            <defs>
              <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF9E6" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#9A7B1C" />
              </radialGradient>
            </defs>

            {/* Connecting Strings */}
            <line x1="-20" y1="60" x2="140" y2="60" stroke="url(#goldGrad)" strokeWidth="3" strokeDasharray="3 2" />
            <line x1="-20" y1="60" x2="140" y2="60" stroke="#FFE5E8" strokeWidth="0.8" />

            {/* Outer golden crown-like ring */}
            <circle cx="60" cy="60" r="42" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" />

            {/* Sunburst golden rays */}
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * 360) / 16;
              return (
                <g key={i} transform={`rotate(${angle} 60 60)`}>
                  <line x1="60" y1="18" x2="60" y2="35" stroke="url(#goldGrad)" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="60" cy="15" r="2.5" fill="#D4AF37" />
                </g>
              );
            })}

            {/* Inner ring layer */}
            <circle cx="60" cy="60" r="32" fill="#780000" stroke="url(#goldGrad)" strokeWidth="2.5" />
            <circle cx="60" cy="60" r="28" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2,2" />

            {/* Eight pointed star pattern */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 360) / 8;
              return (
                <polygon
                  key={i}
                  points="60,35 65,48 78,48 68,57 72,70 60,62 48,70 52,57 42,48 55,48"
                  fill="url(#goldGrad)"
                  transform={`rotate(${angle} 60 60)`}
                  opacity="0.9"
                />
              );
            })}

            {/* Main diamond center stone */}
            <circle cx="60" cy="60" r="12" fill="#D4AF37" />
            <polygon points="60,50 68,60 60,70 52,60" fill="#FFF9E6" />
            <circle cx="60" cy="60" r="3.5" fill="#C1121F" />
          </svg>
        </motion.div>

        {/* Cinematic Text Reveal */}
        <div className="mt-12 text-center space-y-4">
          <motion.h2
            initial={{ opacity: 0, letterSpacing: '0.1em', scale: 0.95 }}
            animate={{ opacity: 1, letterSpacing: '0.02em', scale: 1 }}
            transition={{ duration: 1.2, delay: 1.8, ease: 'easeOut' }}
            className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-soft-gold via-white to-soft-gold"
          >
            Happy Raksha Bandhan, {recipientName} ❤️
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '80px' }}
            transition={{ duration: 0.8, delay: 2.5 }}
            className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.8 }}
            className="text-xs uppercase tracking-widest text-soft-gold font-semibold"
          >
            A golden memory from {creatorName}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
