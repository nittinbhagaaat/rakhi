'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Heart } from 'lucide-react';

interface EnvelopeProps {
  note: string;
  creatorName: string;
  recipientName: string;
  onComplete: () => void;
}

export default function EnvelopeReveal({ note, creatorName, recipientName, onComplete }: EnvelopeProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open' | 'reading'>('closed');

  const handleOpen = () => {
    if (stage === 'closed') {
      setStage('opening');
      setTimeout(() => {
        setStage('open');
      }, 800);
    }
  };

  const handleRead = () => {
    setStage('reading');
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-4 min-h-[400px] md:min-h-[480px]">
      {stage !== 'reading' ? (
        <div className="flex flex-col items-center space-y-6 w-full">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-[#5C0011]">
              One last thing... 💌
            </h3>
            <p className="text-sm font-semibold text-text-secondary">
              A private letter written from the heart.
            </p>
          </div>

          {/* Interactive Envelope */}
          <div
            className="relative w-80 h-52 bg-[#E6C5B3] rounded-xl shadow-lg border border-orange-900/10 flex items-center justify-center cursor-pointer mt-20"
            onClick={stage === 'closed' ? handleOpen : handleRead}
            style={{ perspective: '800px' }}
          >
            {/* Inner Back Panel of Envelope */}
            <div className="absolute inset-0 bg-[#D4B5A3] rounded-xl" />

            {/* Letter peek (slides up when opening/open) */}
            <motion.div
              variants={{
                closed: { y: 20, scale: 0.9, opacity: 0 },
                opening: { y: -20, scale: 0.95, opacity: 0.8 },
                open: { y: -45, scale: 1, opacity: 1 },
              }}
              animate={stage}
              initial="closed"
              className="absolute w-72 h-44 bg-white rounded-lg p-4 shadow-md flex flex-col justify-between border border-text-muted/10 z-10"
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-primary-red uppercase">Dear {recipientName},</span>
                <div className="h-2 w-full bg-text-muted/10 rounded" />
                <div className="h-2 w-5/6 bg-text-muted/10 rounded" />
                <div className="h-2 w-4/5 bg-text-muted/10 rounded" />
              </div>
              <div className="text-right text-[10px] font-bold text-text-muted">
                Read Letter →
              </div>
            </motion.div>

            {/* Side Folds */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                clipPath: 'polygon(0% 0%, 50% 50%, 0% 100%)',
                background: '#DFC0AF',
                filter: 'drop-shadow(2px 0 2px rgba(0,0,0,0.04))',
              }}
            />
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                clipPath: 'polygon(100% 0%, 50% 50%, 100% 100%)',
                background: '#DFC0AF',
                filter: 'drop-shadow(-2px 0 2px rgba(0,0,0,0.04))',
              }}
            />

            {/* Bottom Fold */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                clipPath: 'polygon(0% 100%, 50% 50%, 100% 100%)',
                background: '#D2B3A3',
                borderBottomLeftRadius: '12px',
                borderBottomRightRadius: '12px',
                filter: 'drop-shadow(0 -3px 3px rgba(0,0,0,0.08))',
              }}
            />

            {/* Top Flap (flips open) */}
            <motion.div
              variants={{
                closed: { rotateX: 0, originY: 0, zIndex: 30 },
                opening: { rotateX: 180, originY: 0, zIndex: 5 },
                open: { rotateX: 180, originY: 0, zIndex: 5 },
              }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              animate={stage}
              initial="closed"
              className="absolute inset-x-0 top-0 h-28 bg-[#C8A795]"
              style={{
                clipPath: 'polygon(0% 0%, 50% 75%, 100% 0%)',
                transformOrigin: 'top center',
                filter: 'drop-shadow(0 3px 2px rgba(0,0,0,0.06))',
              }}
            />

            {/* Heart sticker (acts as tap target) */}
            {stage === 'closed' && (
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute z-40 bg-white p-3 rounded-full shadow-lg border border-primary-red/10 flex items-center justify-center"
              >
                <Heart className="w-6 h-6 text-primary-red fill-primary-red animate-pulse" />
              </motion.div>
            )}
          </div>

          <div className="text-center pt-2">
            <span className="text-xs font-semibold text-text-muted animate-pulse">
              {stage === 'closed' ? 'Tap the heart to open the letter' : 'Click the envelope to read it'}
            </span>
          </div>
        </div>
      ) : (
        /* Reading Full Screen Letter */
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 15 }}
          className="w-full bg-[#FFF9F6] border border-orange-900/10 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-8 relative overflow-hidden"
          style={{
            backgroundImage: 'radial-gradient(rgba(107, 74, 80, 0.03) 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }}
        >
          {/* Top subtle ribbon decor */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary-red via-gold to-primary-red" />

          <div className="space-y-6">
            <h4 className="text-xl font-bold font-serif text-primary-red">
              Dear {recipientName},
            </h4>

            {/* Letters are styled in Playfair Display font - scrollable if too long to fit screen */}
            <div className="personal-note-font text-text-secondary text-base md:text-lg whitespace-pre-wrap pl-1 md:pl-2 overflow-y-auto max-h-[160px] md:max-h-[240px] pr-1 scrollbar-thin">
              {note}
            </div>
          </div>

          <div className="flex flex-col items-end border-t border-text-muted/10 pt-6 space-y-1">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
              With all my love,
            </span>
            <span className="text-lg font-bold font-serif text-[#5C0011]">
              {creatorName}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 bg-primary-red text-white font-bold rounded-2xl shadow hover:bg-deep-crimson transition flex items-center justify-center gap-2"
            onClick={onComplete}
          >
            <MailOpen className="w-5 h-5" />
            <span>Finish Reveal</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
