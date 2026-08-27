'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RakhiProps {
  creatorName: string;
  recipientName: string;
}

export default function ClassicRakhi({ creatorName, recipientName }: RakhiProps) {
  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[500px] flex flex-col items-center justify-center bg-radial from-red-950 via-deep-crimson to-wine-red text-white overflow-hidden p-6 rounded-3xl shadow-inner">
      {/* Warm background decorations */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Animation wrapper */}
      <div className="relative w-full max-w-md flex flex-col items-center justify-center">
        {/* Thread lines entering from sides */}
        <svg className="absolute w-full h-32 overflow-visible pointer-events-none" viewBox="0 0 400 100">
          {/* Left thread */}
          <motion.path
            d="M -100 50 Q 50 20, 200 50"
            fill="transparent"
            stroke="#D4AF37"
            strokeWidth="4"
            strokeDasharray="6,4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <motion.path
            d="M -100 50 Q 50 30, 200 50"
            fill="transparent"
            stroke="#C1121F"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
          />

          {/* Right thread */}
          <motion.path
            d="M 500 50 Q 350 80, 200 50"
            fill="transparent"
            stroke="#D4AF37"
            strokeWidth="4"
            strokeDasharray="6,4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <motion.path
            d="M 500 50 Q 350 70, 200 50"
            fill="transparent"
            stroke="#C1121F"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
          />
        </svg>

        {/* Centerpiece Rakhi Mandala */}
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 70,
            damping: 15,
            delay: 1.2,
          }}
          className="relative z-10 w-48 h-48 flex items-center justify-center filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* Outer golden rim */}
            <circle cx="50" cy="50" r="45" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="42" fill="#780000" />

            {/* Concentric patterns */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 360) / 12;
              return (
                <g key={i} transform={`rotate(${angle} 50 50)`}>
                  <path d="M 50 8 C 53 18, 47 18, 50 8" fill="#D4AF37" />
                  <circle cx="50" cy="18" r="3" fill="#C1121F" />
                  <line x1="50" y1="18" x2="50" y2="40" stroke="#D4AF37" strokeWidth="0.5" />
                </g>
              );
            })}

            {/* Inner ring */}
            <circle cx="50" cy="50" r="28" fill="#C1121F" stroke="#D4AF37" strokeWidth="2" />

            {/* Petal ring */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 360) / 8;
              return (
                <path
                  key={i}
                  d="M 50 28 Q 55 38, 50 50 Q 45 38, 50 28"
                  fill="#D4AF37"
                  transform={`rotate(${angle} 50 50)`}
                  opacity="0.8"
                />
              );
            })}

            {/* Center stone */}
            <circle cx="50" cy="50" r="14" fill="#780000" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="8" fill="#FFE5E8" className="animate-pulse" />
            <circle cx="50" cy="50" r="4" fill="#C1121F" />
          </svg>
        </motion.div>

        {/* Text reveals */}
        <div className="mt-8 text-center space-y-3 z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
            className="text-2xl md:text-3xl font-extrabold text-soft-gold font-sans"
          >
            Happy Raksha Bandhan, {recipientName} ❤️
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 3.0 }}
            className="text-sm font-semibold tracking-wide text-soft-rose uppercase"
          >
            With love, {creatorName}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
