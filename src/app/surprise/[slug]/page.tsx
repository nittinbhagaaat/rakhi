import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { dbConnect } from '@/lib/mongodb';
import Surprise, { ISurprise } from '@/models/Surprise';
import RecipientJourney from './RecipientJourney';
import { Heart } from 'lucide-react';

interface SurprisePageProps {
  params: Promise<{ slug: string }>;
}

// 1. Generate suspenseful, secure SEO metadata
export async function generateMetadata({ params }: SurprisePageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    await dbConnect();
    const surprise = await Surprise.findOne({ slug });

    if (!surprise) {
      return {
        title: 'Surprise Lost 🥲 | Rakhi Surprise',
        description: 'This surprise seems to have wandered off.',
      };
    }

    // Keep it suspenseful. Do NOT reveal notes, photos, or gifts.
    return {
      title: 'A Raksha Bandhan Surprise Is Waiting For You ❤️',
      description: `Someone made something special for you this Raksha Bandhan. Open it when you're ready. 🎁`,
      openGraph: {
        title: 'A Raksha Bandhan Surprise Is Waiting For You ❤️',
        description: `Someone made something special for you. Open it when you're ready. 🎁`,
        type: 'website',
      },
    };
  } catch {
    return {
      title: 'A Rakhi Surprise Is Waiting... ❤️',
      description: 'Open this link to view your special Raksha Bandhan greeting.',
    };
  }
}

// 2. Main Server Page component
export default async function SurprisePage({ params }: SurprisePageProps) {
  const { slug } = await params;
  let surprise: ISurprise | null = null;
  let errorMsg = '';

  try {
    await dbConnect();
    surprise = await Surprise.findOne({ slug });
    
    if (!surprise) {
      errorMsg = 'missing';
    } else if (surprise.status !== 'published') {
      errorMsg = 'unpublished';
    }
  } catch (e) {
    console.error('Failed to load surprise on server:', e);
    errorMsg = 'server-error';
  }

  // Polished missing/error states
  if (errorMsg || !surprise) {
    return (
      <div className="h-screen max-h-screen bg-warm-ivory flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-primary-red/5 shadow-xl max-w-sm w-full space-y-6">
          <div className="flex justify-center text-primary-red">
            <Heart className="w-16 h-16 stroke-[1.5]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-[#5C0011]">
              {errorMsg === 'unpublished'
                ? 'This surprise is still a draft!'
                : 'This surprise seems to have wandered off. 🥲'}
            </h2>
            <p className="text-sm font-semibold text-text-secondary">
              {errorMsg === 'unpublished'
                ? 'The creator has not published this link yet.'
                : 'Double-check the link or create a brand new surprise for your sibling.'}
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center font-extrabold rounded-2xl bg-primary-red text-white hover:bg-deep-crimson transition duration-200 px-6 py-3.5 shadow-sm text-sm"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Convert mongoose schema to simple plain object for client component
  const safeData = {
    creator: { name: surprise.creator.name },
    recipient: { name: surprise.recipient.name, type: surprise.recipient.type },
    note: surprise.note,
    rakhiTemplate: surprise.rakhiTemplate,
    virtualGift: surprise.virtualGift,
    photos: surprise.photos.map((p) => ({
      url: p.url,
      order: p.order,
      alt: p.alt || '',
    })),
    status: surprise.status,
  };

  return <RecipientJourney mockData={safeData} />;
}
