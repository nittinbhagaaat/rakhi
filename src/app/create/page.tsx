'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Upload,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Share2,
  Copy,
  Check,
  Eye,
  CheckCircle2,
  Heart
} from 'lucide-react';

import Link from 'next/link';
import Stepper from '@/components/ui/Stepper';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { SurpriseInput } from '@/lib/validations';

// Recipient Journey Component for inside-preview mode
import RecipientJourney from '../surprise/[slug]/RecipientJourney';

const STEPS = [
  'Recipient',
  'Names',
  'Message',
  'Rakhi style',
  'Virtual gift',
  'Memory album',
  'Preview'
];

interface SavedState extends SurpriseInput {
  currentStep: number;
  id?: string;
  slug?: string;
}

export default function CreateSurpriseWizard() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Core Wizard States
  const [currentStep, setCurrentStep] = useState(1);
  const [dbId, setDbId] = useState<string | null>(null);
  const [publishedSlug, setPublishedSlug] = useState<string | null>(null);
  
  // Hydration state
  const [isHydrated, setIsHydrated] = useState(false);

  // Form Field States
  const [creatorName, setCreatorName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientType, setRecipientType] = useState<'brother' | 'sister'>('sister');
  const [note, setNote] = useState('');
  const [rakhiTemplate, setRakhiTemplate] = useState<'classic' | 'golden' | 'floral' | 'fun' | 'magical'>('classic');
  const [virtualGift, setVirtualGift] = useState<'flower' | 'chocolate' | 'award' | 'crown' | 'mystery' | 'wish-star'>('flower');
  const [photos, setPhotos] = useState<Array<{ url: string; order: number; publicId?: string; alt?: string }>>([]);

  // UI/UX States
  const [uploading, setUploading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // 1. Load saved state from LocalStorage on mount
  useEffect(() => {
    let timer: NodeJS.Timeout;
    try {
      const stored = localStorage.getItem('rakhi_surprise_creator_state');
      if (stored) {
        const parsed = JSON.parse(stored) as SavedState;
        timer = setTimeout(() => {
          setCurrentStep(parsed.currentStep || 1);
          setCreatorName(parsed.creator?.name || '');
          setRecipientName(parsed.recipient?.name || '');
          setRecipientType(parsed.recipient?.type || 'sister');
          setNote(parsed.note || '');
          setRakhiTemplate(parsed.rakhiTemplate || 'classic');
          setVirtualGift(parsed.virtualGift || 'flower');
          setPhotos(parsed.photos || []);
          if (parsed.id) setDbId(parsed.id);
          if (parsed.slug) setPublishedSlug(parsed.slug);
          setIsHydrated(true);
        }, 0);
      } else {
        timer = setTimeout(() => {
          setIsHydrated(true);
        }, 0);
      }
    } catch (e) {
      console.error('Failed to load local storage state:', e);
      timer = setTimeout(() => {
        setIsHydrated(true);
      }, 0);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  // 2. Persist state to LocalStorage on change
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const stateToSave: SavedState = {
        currentStep,
        creator: { name: creatorName },
        recipient: { name: recipientName, type: recipientType },
        note,
        rakhiTemplate,
        virtualGift,
        photos,
        status: publishedSlug ? 'published' : 'draft',
        id: dbId || undefined,
        slug: publishedSlug || undefined
      };
      localStorage.setItem('rakhi_surprise_creator_state', JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Failed to save state to local storage:', e);
    }
  }, [currentStep, creatorName, recipientName, recipientType, note, rakhiTemplate, virtualGift, photos, dbId, publishedSlug, isHydrated]);

  // Form templates
  const fillSampleNote = (category: 'sweet' | 'emotional' | 'funny' | 'simple') => {
    let sample = '';
    switch (category) {
      case 'sweet':
        sample = `You make my life so much brighter just by being in it. Thank you for all the laughter, the support, and for being the best sibling I could ever ask for. Happy Raksha Bandhan! ❤️`;
        break;
      case 'emotional':
        sample = `We don't say it out loud very often, but you mean the world to me. No matter where life takes us, I promise I will always stand by you and protect you. You are my constant. Happy Raksha Bandhan. ❤️`;
        break;
      case 'funny':
        sample = `We may fight over the smallest things, steal each other's food, and annoy each other every single day 😂\n\nBut honestly, life would be way too boring without you.\n\nThank you for always being there, even when we don't say these things out loud.\n\nHappy Raksha Bandhan ❤️`;
        break;
      case 'simple':
        sample = `Through all the fights and laughs, you are my favorite person. Happy Raksha Bandhan! Love you always. ❤️`;
        break;
    }
    setNote(sample);
  };

  // Handle image upload API call
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (photos.length + files.length > 10) {
      setErrorText('You can upload a maximum of 10 photos.');
      return;
    }

    setUploading(true);
    setErrorText(null);

    try {
      const uploaded: typeof photos = [...photos];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // 5MB Validation
        if (file.size > 5 * 1024 * 1024) {
          throw new Error(`File "${file.name}" exceeds the 5MB limit.`);
        }

        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || 'Failed to upload photo.');
        }

        const data = await res.json();
        uploaded.push({
          url: data.url,
          publicId: data.publicId,
          order: uploaded.length,
          alt: file.name
        });
      }

      setPhotos(uploaded);
    } catch (err) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : 'We couldn\'t add that memory. Please try again.';
      setErrorText(errMsg);
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removePhoto = (idx: number) => {
    const updated = photos.filter((_, i) => i !== idx).map((photo, i) => ({
      ...photo,
      order: i
    }));
    setPhotos(updated);
  };

  const movePhoto = (idx: number, direction: 'left' | 'right') => {
    if (direction === 'left' && idx === 0) return;
    if (direction === 'right' && idx === photos.length - 1) return;

    const targetIdx = direction === 'left' ? idx - 1 : idx + 1;
    const updated = [...photos];
    const temp = updated[idx];
    updated[idx] = updated[targetIdx];
    updated[targetIdx] = temp;

    // Fix ordering indices
    const normalized = updated.map((photo, i) => ({
      ...photo,
      order: i
    }));

    setPhotos(normalized);
  };

  // Form Validation per step
  const validateStep = (): boolean => {
    setFieldErrors({});
    setErrorText(null);

    if (currentStep === 1) {
      // Recipient type is always set (enum sister/brother)
      return true;
    }
    if (currentStep === 2) {
      const errors: Record<string, string> = {};
      if (!creatorName.trim()) errors.creatorName = 'Your name is required';
      if (!recipientName.trim()) errors.recipientName = "Sibling's name is required";
      
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return false;
      }
      return true;
    }
    if (currentStep === 3) {
      if (!note.trim()) {
        setErrorText('Please write a personal note for your sibling.');
        return false;
      }
      if (note.length > 2000) {
        setErrorText('Personal note cannot exceed 2000 characters.');
        return false;
      }
      return true;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Save to DB Draft / Update
  const saveDraft = async (): Promise<string | null> => {
    try {
      const payload = {
        creator: { name: creatorName },
        recipient: { name: recipientName, type: recipientType },
        note,
        rakhiTemplate,
        virtualGift,
        photos,
        status: 'draft'
      };

      const url = dbId ? `/api/surprises/${dbId}` : '/api/surprises';
      const method = dbId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Server error saving surprise.');
      }

      const resData = await res.json();
      const newId = resData.data._id;
      setDbId(newId);
      return newId;
    } catch (e) {
      console.error(e);
      const errMsg = e instanceof Error ? e.message : 'Failed to save surprise settings.';
      setErrorText(errMsg);
      return null;
    }
  };

  // Publish Surprise Link
  const handlePublish = async () => {
    setPublishing(true);
    setErrorText(null);
    try {
      // 1. Save latest draft details
      const id = await saveDraft();
      if (!id) {
        throw new Error('Failed to save settings before publishing.');
      }

      // 2. Call publish API
      const res = await fetch(`/api/surprises/${id}/publish`, {
        method: 'POST'
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Server failed to publish surprise.');
      }

      const resData = await res.json();
      const slug = resData.data.slug;
      setPublishedSlug(slug);
      
      // Update local storage status
      const updatedState: SavedState = {
        currentStep,
        creator: { name: creatorName },
        recipient: { name: recipientName, type: recipientType },
        note,
        rakhiTemplate,
        virtualGift,
        photos,
        status: 'published',
        id,
        slug
      };
      localStorage.setItem('rakhi_surprise_creator_state', JSON.stringify(updatedState));
    } catch (e) {
      console.error(e);
      const errMsg = e instanceof Error ? e.message : 'Failed to publish surprise. Please try again.';
      setErrorText(errMsg);
    } finally {
      setPublishing(false);
    }
  };

  // Reset Creator Flow
  const handleCreateNew = () => {
    localStorage.removeItem('rakhi_surprise_creator_state');
    setCreatorName('');
    setRecipientName('');
    setRecipientType('sister');
    setNote('');
    setRakhiTemplate('classic');
    setVirtualGift('flower');
    setPhotos([]);
    setDbId(null);
    setPublishedSlug(null);
    setCurrentStep(1);
  };

  // Utilities
  const copyShareLink = () => {
    if (!publishedSlug) return;
    const url = `${window.location.origin}/surprise/${publishedSlug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Hydration fallback
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-warm-ivory flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <Heart className="w-10 h-10 text-primary-red fill-primary-red animate-pulse" />
          <p className="text-sm font-semibold text-text-secondary">Preparing something beautiful... ❤️</p>
        </div>
      </div>
    );
  }

  // Render Publish Success screen
  if (publishedSlug) {
    const shareUrl = `${window.location.origin}/surprise/${publishedSlug}`;
    const waText = encodeURIComponent(
      `I made something special for you this Raksha Bandhan ❤️🎀\n\nOpen this when you're ready for a surprise 👀🎁\n\n${shareUrl}`
    );

    return (
      <div className="min-h-screen bg-warm-ivory py-12 px-6 flex flex-col justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 md:p-12 rounded-3xl border border-primary-red/5 shadow-xl max-w-lg w-full text-center space-y-8"
        >
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 border border-green-200 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-[#5C0011]">
              Your surprise is ready! 🎉
            </h2>
            <p className="text-sm font-semibold text-text-secondary">
              Share the magic link below with {recipientName}. Keep it secret! 👀
            </p>
          </div>

          {/* Copy link display */}
          <div className="flex items-center gap-2 p-3 bg-warm-ivory rounded-2xl border border-primary-red/15 relative overflow-hidden select-all">
            <span className="text-xs md:text-sm font-bold text-text-secondary truncate flex-1 text-left px-2">
              {shareUrl}
            </span>
            <button
              onClick={copyShareLink}
              className="p-3 bg-white text-primary-red border border-primary-red/10 rounded-xl hover:bg-soft-rose transition duration-200 shadow-sm flex items-center justify-center shrink-0"
              title="Copy Link"
            >
              {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={`https://api.whatsapp.com/send?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center font-extrabold rounded-2xl bg-green-600 text-white hover:bg-green-700 transition duration-200 px-6 py-4 shadow-sm text-base gap-2"
            >
              <Share2 className="w-5 h-5" />
              <span>Share on WhatsApp</span>
            </a>
            <Link
              href={`/surprise/${publishedSlug}`}
              target="_blank"
              className="flex-1 inline-flex items-center justify-center font-extrabold rounded-2xl bg-soft-rose text-primary-red hover:bg-blush transition duration-200 px-6 py-4 shadow-sm border border-primary-red/10 text-base"
            >
              Preview Experience
            </Link>
          </div>

          <div className="border-t border-text-muted/10 pt-6">
            <Button variant="ghost" onClick={handleCreateNew} className="text-xs uppercase tracking-widest font-black">
              Create another surprise
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render Full Screen Recipient Experience Preview
  if (isPreviewMode) {
    return (
      <div className="fixed inset-0 z-50 bg-warm-ivory overflow-hidden flex flex-col">
        {/* Banner telling the user they are in preview mode */}
        <div className="sticky top-0 bg-primary-red text-white py-2 px-6 flex justify-between items-center z-50 shadow-md shrink-0">
          <span className="text-xs md:text-sm font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            <span>Surprise Preview Mode</span>
          </span>
          <Button
            variant="ghost"
            onClick={() => setIsPreviewMode(false)}
            className="text-white hover:bg-white/10 px-3 py-1.5 text-xs rounded-lg border border-white/20 font-extrabold"
          >
            Exit Preview
          </Button>
        </div>

        {/* Mocked Journey Experience (passed from memory state) */}
        <div className="flex-1 w-full h-full overflow-hidden relative">
          <RecipientJourney
            mockData={{
              creator: { name: creatorName || 'Anthony' },
              recipient: { name: recipientName || 'Priya', type: recipientType },
              note: note || 'Happy Raksha Bandhan!',
              rakhiTemplate,
              virtualGift,
              photos,
              status: 'draft'
            }}
            onReplay={() => {}}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-ivory py-10 px-4 md:px-6 flex flex-col justify-between">
      {/* Header */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between pb-8">
        <Link href="/" className="flex items-center gap-1.5">
          <Heart className="w-5 h-5 text-primary-red fill-primary-red" />
          <span className="text-lg font-black tracking-tight text-[#5C0011]">
            Rakhi<span className="text-primary-red font-black">Surprise</span>
          </span>
        </Link>
        <span className="text-xs font-semibold text-text-muted">
          Draft auto-saved
        </span>
      </header>

      {/* Main wizard container */}
      <main className="flex-1 w-full max-w-2xl mx-auto flex flex-col items-center">
        {/* Stepper progress */}
        <div className="w-full mb-8">
          <Stepper currentStep={currentStep} totalSteps={7} steps={STEPS} />
        </div>

        {/* Card containing step content */}
        <div className="w-full bg-white p-6 md:p-10 rounded-3xl border border-primary-red/5 shadow-lg relative min-h-[420px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col justify-center py-4"
            >
              {/* STEP 1: CHOOSE RECIPIENT */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Who is this surprise for? 🎁</h2>
                    <p className="text-sm font-semibold text-text-secondary">Select if your sibling is a sister or a brother.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Sister Card */}
                    <div
                      onClick={() => setRecipientType('sister')}
                      className={`cursor-pointer p-6 rounded-2xl border-2 transition duration-200 flex flex-col justify-between space-y-4 hover:shadow-md ${
                        recipientType === 'sister'
                          ? 'border-primary-red bg-soft-rose/20 shadow'
                          : 'border-text-muted/10 bg-white'
                      }`}
                    >
                      <div className="text-4xl">👧</div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-black text-text-primary">For My Sister</h3>
                        <p className="text-xs font-medium text-text-secondary leading-relaxed">
                          Create something special for the sister who makes life more beautiful and slightly more chaotic. 😂❤️
                        </p>
                      </div>
                    </div>

                    {/* Brother Card */}
                    <div
                      onClick={() => setRecipientType('brother')}
                      className={`cursor-pointer p-6 rounded-2xl border-2 transition duration-200 flex flex-col justify-between space-y-4 hover:shadow-md ${
                        recipientType === 'brother'
                          ? 'border-primary-red bg-soft-rose/20 shadow'
                          : 'border-text-muted/10 bg-white'
                      }`}
                    >
                      <div className="text-4xl">👦</div>
                      <div className="space-y-1">
                        <h3 className="text-lg font-black text-text-primary">For My Brother</h3>
                        <p className="text-xs font-medium text-text-secondary leading-relaxed">
                          Create a special surprise for the brother who annoys you, protects you, and somehow always steals your stuff. ❤️😂
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: ENTER NAMES */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Let&apos;s get acquainted ✨</h2>
                    <p className="text-sm font-semibold text-text-secondary">We will use these names inside the surprise animations.</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <Input
                      label="Your Name"
                      placeholder="e.g. Anthony"
                      value={creatorName}
                      onChange={(e) => {
                        setCreatorName(e.target.value);
                        if (fieldErrors.creatorName) setFieldErrors(prev => ({ ...prev, creatorName: '' }));
                      }}
                      error={fieldErrors.creatorName}
                    />

                    <Input
                      label="Your Sibling's Name"
                      placeholder="e.g. Priya"
                      value={recipientName}
                      onChange={(e) => {
                        setRecipientName(e.target.value);
                        if (fieldErrors.recipientName) setFieldErrors(prev => ({ ...prev, recipientName: '' }));
                      }}
                      error={fieldErrors.recipientName}
                    />

                    {recipientName.trim() && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs font-bold text-primary-red pt-1"
                      >
                        Let&apos;s create something unforgettable for {recipientName} ❤️
                      </motion.p>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3: WRITE PERSONAL NOTE */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Write something from your heart 💌</h2>
                    <p className="text-sm font-semibold text-text-secondary">Don&apos;t worry about making it perfect. They&apos;ll remember that you made it.</p>
                  </div>

                  {/* Note Templates Inspirations */}
                  <div className="flex flex-wrap gap-2 py-1">
                    <button
                      type="button"
                      onClick={() => fillSampleNote('sweet')}
                      className="text-xs font-bold px-3 py-2 bg-warm-ivory rounded-full border border-primary-red/10 hover:bg-soft-rose transition text-text-primary"
                    >
                      ❤️ Sweet & Loving
                    </button>
                    <button
                      type="button"
                      onClick={() => fillSampleNote('emotional')}
                      className="text-xs font-bold px-3 py-2 bg-warm-ivory rounded-full border border-primary-red/10 hover:bg-soft-rose transition text-text-primary"
                    >
                      🥹 Emotional
                    </button>
                    <button
                      type="button"
                      onClick={() => fillSampleNote('funny')}
                      className="text-xs font-bold px-3 py-2 bg-warm-ivory rounded-full border border-primary-red/10 hover:bg-soft-rose transition text-text-primary"
                    >
                      😂 Funny
                    </button>
                    <button
                      type="button"
                      onClick={() => fillSampleNote('simple')}
                      className="text-xs font-bold px-3 py-2 bg-warm-ivory rounded-full border border-primary-red/10 hover:bg-soft-rose transition text-text-primary"
                    >
                      ✨ Short & Simple
                    </button>
                  </div>

                  <Textarea
                    placeholder={`Dear ${recipientName || 'Sibling'},\n\nWrite your sweet, emotional, or funny thoughts here...`}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-[160px]"
                  />
                </div>
              )}

              {/* STEP 4: CHOOSE RAKHI TEMPLATE */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Choose a Rakhi reveal style 🎀</h2>
                    <p className="text-sm font-semibold text-text-secondary">This vector animation plays during the opening experience.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                    {([
                      { id: 'classic', label: 'Classic Red & Gold', icon: '🔴', desc: 'Traditional mandala centerpiece.' },
                      { id: 'golden', label: 'Golden Celebration', icon: '⭐', desc: 'Luxurious starburst and golden particles.' },
                      { id: 'floral', label: 'Floral Lotus', icon: '🌸', desc: 'Soft floating petals and natural tones.' },
                      { id: 'fun', label: 'Playful Certified', icon: '🏆', desc: 'Bouncy motion, smiley badge, and confetti.' },
                      { id: 'magical', label: 'Magical Night', icon: '🌌', desc: 'Deep burgundy sky with glowing sparkles.' }
                    ] as const).map((tpl) => (
                      <div
                        key={tpl.id}
                        onClick={() => setRakhiTemplate(tpl.id)}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition flex items-start gap-3 hover:shadow-sm ${
                          rakhiTemplate === tpl.id
                            ? 'border-primary-red bg-soft-rose/25'
                            : 'border-text-muted/10 bg-white'
                        }`}
                      >
                        <span className="text-2xl">{tpl.icon}</span>
                        <div className="space-y-0.5">
                          <h4 className="font-bold text-sm text-text-primary">{tpl.label}</h4>
                          <p className="text-[10px] font-medium text-text-muted leading-relaxed">{tpl.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: CHOOSE VIRTUAL GIFT */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Select a virtual gift 🎁</h2>
                    <p className="text-sm font-semibold text-text-secondary">Your sibling will tap on a gift box to reveal this surprise.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {([
                      { id: 'flower', label: 'Forever Flower', icon: '🌹', desc: 'A rose that slowly blooms.' },
                      { id: 'chocolate', label: 'Chocolates', icon: '🍫', desc: 'An animated chocolate box opens.' },
                      { id: 'award', label: 'Sibling Award', icon: '🏆', desc: 'Custom achievement award.' },
                      { id: 'crown', label: 'Royal Crown', icon: '👑', desc: 'Crown landing on recipient name.' },
                      { id: 'mystery', label: 'Mystery Box', icon: '🎁', desc: 'Animated box opening reveal.' },
                      { id: 'wish-star', label: 'Wish Star', icon: '🌟', desc: 'Glowing wish-granting star.' }
                    ] as const).map((g) => (
                      <div
                        key={g.id}
                        onClick={() => setVirtualGift(g.id)}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition flex flex-col items-center justify-between text-center gap-2 hover:shadow-sm ${
                          virtualGift === g.id
                            ? 'border-primary-red bg-soft-rose/25'
                            : 'border-text-muted/10 bg-white'
                        }`}
                      >
                        <span className="text-3xl">{g.icon}</span>
                        <div className="space-y-0.5">
                          <h4 className="font-bold text-xs text-text-primary">{g.label}</h4>
                          <p className="text-[9px] font-medium text-text-muted leading-relaxed">{g.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 6: OPTIONAL MEMORIES ALBUM */}
              {currentStep === 6 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Add your favorite memories together 📸</h2>
                    <p className="text-sm font-semibold text-text-secondary">Turn your surprise into a Polaroid photo stack. (Optional, max 10)</p>
                  </div>

                  {/* Drag drop zone */}
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-primary-red/20 rounded-2xl p-6 bg-warm-ivory/50 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-soft-rose/10 transition"
                  >
                    <Upload className="w-8 h-8 text-primary-red" />
                    <span className="text-sm font-bold text-text-primary">
                      {uploading ? 'Uploading image...' : 'Click to upload photos'}
                    </span>
                    <span className="text-xs text-text-muted">
                      Support JPG, PNG, WEBP. Max size 5MB.
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={handlePhotoUpload}
                      disabled={uploading}
                    />
                  </div>

                  {/* Photo Previews & Reordering List */}
                  {photos.length > 0 && (
                    <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider">
                        Uploaded Photos ({photos.length})
                      </p>
                      <div className="flex flex-col gap-2">
                        {photos.map((p, idx) => (
                          <div
                            key={p.url}
                            className="flex items-center gap-3 p-2 bg-warm-ivory rounded-xl border border-primary-red/5"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.url}
                              alt="Thumbnail"
                              className="w-12 h-12 object-cover rounded-lg border"
                            />
                            <div className="flex-1 text-xs font-bold text-text-secondary truncate">
                              Memory #{idx + 1}
                            </div>
                            
                            {/* Reordering and deleting buttons */}
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => movePhoto(idx, 'left')}
                                className="p-1.5 bg-white rounded border hover:bg-soft-rose disabled:opacity-30 flex items-center justify-center"
                                title="Move Up"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === photos.length - 1}
                                onClick={() => movePhoto(idx, 'right')}
                                className="p-1.5 bg-white rounded border hover:bg-soft-rose disabled:opacity-30 flex items-center justify-center"
                                title="Move Down"
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removePhoto(idx)}
                                className="p-1.5 bg-white text-primary-red rounded border hover:bg-red-50 flex items-center justify-center"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 7: PREVIEW BEFORE PUBLISHING */}
              {currentStep === 7 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-black text-[#5C0011]">Your surprise is ready ❤️</h2>
                    <p className="text-sm font-semibold text-text-secondary">Confirm the details and preview the full animated journey.</p>
                  </div>

                  <div className="bg-warm-ivory/50 rounded-2xl p-5 border border-primary-red/5 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-xs font-bold">
                      <div>
                        <span className="text-text-muted block uppercase">For sibling</span>
                        <span className="text-sm text-text-primary">{recipientName} ({recipientType})</span>
                      </div>
                      <div>
                        <span className="text-text-muted block uppercase">From you</span>
                        <span className="text-sm text-text-primary">{creatorName}</span>
                      </div>
                      <div>
                        <span className="text-text-muted block uppercase">Rakhi Theme</span>
                        <span className="text-sm text-text-primary uppercase">{rakhiTemplate}</span>
                      </div>
                      <div>
                        <span className="text-text-muted block uppercase">Virtual Gift</span>
                        <span className="text-sm text-text-primary uppercase">{virtualGift}</span>
                      </div>
                    </div>

                    <div className="border-t border-text-muted/10 pt-3">
                      <span className="text-xs text-text-muted block font-bold uppercase">Personal note preview</span>
                      <p className="text-xs font-medium text-text-secondary line-clamp-3 italic mt-1 pl-2 border-l-2 border-primary-red/20">
                        {note}
                      </p>
                    </div>

                    <div className="border-t border-text-muted/10 pt-3 flex items-center justify-between">
                      <span className="text-xs text-text-muted font-bold uppercase">Memory Album</span>
                      <span className="text-xs font-bold text-primary-red">
                        {photos.length > 0 ? `${photos.length} photos uploaded` : 'No photos added (skipped)'}
                      </span>
                    </div>
                  </div>

                  {/* Preview Button */}
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => setIsPreviewMode(true)}
                    className="w-full flex items-center justify-center gap-2 border border-primary-red/20 py-3.5"
                  >
                    <Eye className="w-5 h-5" />
                    <span>Preview Surprise Journey</span>
                  </Button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Error Message display */}
          {errorText && (
            <div className="my-2 p-3 bg-red-50 text-primary-red text-xs font-semibold rounded-xl border border-red-200">
              {errorText}
            </div>
          )}

          {/* Stepper Wizard Actions */}
          <div className="flex items-center justify-between border-t border-text-muted/10 pt-6 mt-6">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 1 || publishing}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold disabled:opacity-30"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Button>

            {currentStep < 7 ? (
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={uploading}
                className="flex items-center gap-1.5 px-6 py-2.5 text-sm font-bold"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handlePublish}
                isLoading={publishing}
                className="flex items-center gap-1.5 px-8 py-3 text-sm font-bold shadow-lg"
              >
                <span>Publish Surprise</span>
                <Sparkles className="w-4 h-4 fill-white" />
              </Button>
            )}
          </div>
        </div>
      </main>

      {/* Spacer */}
      <div className="h-6" />
    </div>
  );
}
