import Link from 'next/link';
import { Mail, Gift, Heart, Sparkles, Image as ImageIcon, Link2, ChevronRight, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-warm-ivory text-text-primary selection:bg-soft-rose">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[400px] opacity-15 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#C1121F" strokeWidth="0.5">
          <circle cx="100" cy="0" r="80" />
          <circle cx="100" cy="0" r="60" />
          <circle cx="100" cy="0" r="40" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="absolute bottom-20 left-0 w-[30vw] h-[30vw] max-w-[300px] opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#C1121F" strokeWidth="0.8">
          <circle cx="0" cy="100" r="90" />
          <circle cx="0" cy="100" r="60" />
        </svg>
      </div>

      {/* Header / Navbar */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary-red text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition duration-200">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          <span className="text-xl font-black tracking-tight text-[#5C0011]">
            Rakhi<span className="text-primary-red">Surprise</span>
          </span>
        </Link>

        <Link
          href="/create"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-primary-red hover:text-deep-crimson hover:underline transition duration-200"
        >
          <span>Start Creating</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 md:py-20 z-10 space-y-24 md:space-y-36">
        
        {/* HERO SECTION */}
        <section className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
          {/* Subtle badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-soft-rose text-primary-red text-xs font-bold uppercase tracking-wider border border-primary-red/5">
            <Sparkles className="w-3.5 h-3.5 fill-primary-red" />
            <span>Personalized & Shareable Digital Gifts</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-[#5C0011] leading-[1.1] font-sans">
            More than a gift. <br />
            A memory they&apos;ll open with a <span className="text-primary-red">smile. ❤️</span>
          </h1>

          <p className="text-base md:text-xl text-text-secondary font-medium max-w-2xl leading-relaxed">
            Create a personalized, magical Rakhi surprise for your brother or sister. Write a heartfelt letter, upload cherished memories, pick a virtual gift, and share it via a unique link.
          </p>

          <div className="flex flex-col items-center gap-3 pt-4">
            <Link
              href="/create"
              className="inline-flex items-center justify-center font-bold rounded-2xl bg-primary-red text-white hover:bg-deep-crimson shadow-md hover:shadow-xl hover:-translate-y-0.5 transition duration-200 px-8 py-4 text-lg gap-2"
            >
              <span>Create a Surprise</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <span className="text-xs font-semibold text-text-muted">
              Made with love. Shared with family. ❤️
            </span>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-[#5C0011]">
              How the surprise works
            </h2>
            <p className="text-sm font-semibold text-text-muted uppercase tracking-widest">
              Simple steps to deliver pure emotion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-3xl border border-primary-red/5 shadow-sm hover:shadow-md transition flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-soft-rose text-primary-red flex items-center justify-center font-bold text-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-text-primary">Make It Personal</h3>
              <p className="text-sm font-medium text-text-secondary leading-relaxed">
                Add your sibling&apos;s name, write a sweet or funny message, and upload your favorite photos to build a digital polaroid memory album.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-3xl border border-primary-red/5 shadow-sm hover:shadow-md transition flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-soft-rose text-primary-red flex items-center justify-center font-bold text-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-text-primary">Choose the Magic</h3>
              <p className="text-sm font-medium text-text-secondary leading-relaxed">
                Select from 5 cinematic Rakhi vector animations (Classic, Golden, Magical, Floral, Fun) and wrap a virtual interactive gift box.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-3xl border border-primary-red/5 shadow-sm hover:shadow-md transition flex flex-col space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-soft-rose text-primary-red flex items-center justify-center font-bold text-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-text-primary">Share the Surprise</h3>
              <p className="text-sm font-medium text-text-secondary leading-relaxed">
                Get a custom, non-predictable link to share on WhatsApp. They open it and experience a beautiful, step-by-step animated reveal journey.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURES SHOWCASE */}
        <section className="bg-white p-8 md:p-12 rounded-3xl border border-primary-red/5 shadow-sm space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-[#5C0011]">
              Inside the reveal journey
            </h2>
            <p className="text-sm font-semibold text-text-secondary">
              We design every scene to build suspense and warm their heart.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="flex flex-col items-center text-center p-4 space-y-3 bg-warm-ivory/50 rounded-2xl border border-primary-red/5">
              <div className="p-3 bg-soft-rose rounded-xl text-primary-red">
                <Mail className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-text-primary">Personal Letters</h4>
              <p className="text-xs font-medium text-text-muted leading-relaxed">
                Beautiful serif text overlays mimicking physical paper letters.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 space-y-3 bg-warm-ivory/50 rounded-2xl border border-primary-red/5">
              <div className="p-3 bg-soft-rose rounded-xl text-primary-red">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-text-primary">Rakhi Reveals</h4>
              <p className="text-xs font-medium text-text-muted leading-relaxed">
                Interactive SVG animations that assemble threads on screen.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 space-y-3 bg-warm-ivory/50 rounded-2xl border border-primary-red/5">
              <div className="p-3 bg-soft-rose rounded-xl text-primary-red">
                <Gift className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-text-primary">Virtual Gifts</h4>
              <p className="text-xs font-medium text-text-muted leading-relaxed">
                Tap-to-unwrap interactive gifts with blooming flowers or awards.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 space-y-3 bg-warm-ivory/50 rounded-2xl border border-primary-red/5">
              <div className="p-3 bg-soft-rose rounded-xl text-primary-red">
                <ImageIcon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-text-primary">Shared Memories</h4>
              <p className="text-xs font-medium text-text-muted leading-relaxed">
                Tappable Polaroid cards that shuffle as you sweep them away.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 space-y-3 bg-warm-ivory/50 rounded-2xl border border-primary-red/5">
              <div className="p-3 bg-soft-rose rounded-xl text-primary-red">
                <Link2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-sm text-text-primary">One Custom Link</h4>
              <p className="text-xs font-medium text-text-muted leading-relaxed">
                Generate secure share links without exposing contents upfront.
              </p>
            </div>
          </div>
        </section>

        {/* EMOTIONAL CTA */}
        <section className="text-center bg-gradient-to-b from-[#780000] to-wine-red text-white p-8 md:p-16 rounded-3xl shadow-xl flex flex-col items-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl">
            This Raksha Bandhan, make something they&apos;ll remember. ❤️
          </h2>
          
          <p className="text-sm md:text-base text-soft-rose max-w-md font-medium">
            It takes just 3 minutes to put a smile on their face that lasts all day. No shipping delays, no plastic waste. Just real emotions.
          </p>

          <div className="pt-2">
            <Link
              href="/create"
              className="inline-flex items-center justify-center font-extrabold rounded-2xl bg-white text-primary-red hover:bg-soft-rose transition duration-200 px-8 py-4 text-base shadow"
            >
              Start Creating
            </Link>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-8 border-t border-primary-red/10 text-center text-xs font-semibold text-text-muted z-10">
        <p>© {new Date().getFullYear()} Rakhi Surprise. Made with ❤️ for brothers & sisters everywhere.</p>
      </footer>
    </div>
  );
}
