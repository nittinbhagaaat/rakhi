'use client';

import React from 'react';
import ClassicRakhi from './ClassicRakhi';
import GoldenRakhi from './GoldenRakhi';
import FloralRakhi from './FloralRakhi';
import FunRakhi from './FunRakhi';
import MagicalRakhi from './MagicalRakhi';

interface RakhiRevealProps {
  template: 'classic' | 'golden' | 'floral' | 'fun' | 'magical';
  creatorName: string;
  recipientName: string;
}

export default function RakhiReveal({ template, creatorName, recipientName }: RakhiRevealProps) {
  switch (template) {
    case 'classic':
      return <ClassicRakhi creatorName={creatorName} recipientName={recipientName} />;
    case 'golden':
      return <GoldenRakhi creatorName={creatorName} recipientName={recipientName} />;
    case 'floral':
      return <FloralRakhi creatorName={creatorName} recipientName={recipientName} />;
    case 'fun':
      return <FunRakhi creatorName={creatorName} recipientName={recipientName} />;
    case 'magical':
      return <MagicalRakhi creatorName={creatorName} recipientName={recipientName} />;
    default:
      return <ClassicRakhi creatorName={creatorName} recipientName={recipientName} />;
  }
}
