import { ArrowRight, Leaf, Star, Sparkles, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-moss pt-24 pb-16">
      {/* Ambient background imagery and gradients */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Decorative glowing blurs */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-primary-light/20 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & Call-To-Actions */}
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20 shadow-soft">
              <Leaf className="w-4 h-4 text-emerald-300" />
              <span className="text-xs sm:text-sm text-white font-semibold tracking-wide">
                Authentic Vedic Science • 100% Wildcrafted & Organic
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
              Ancient Wisdom <br />
              <span className="text-emerald-300 italic font-serif">for Modern Vitality.</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-8 leading-relaxed font-normal">
              Harmonize your mind, body, and spirit with cold-milled adaptogens, dosha-balancing tonics, and sacred botanical remedies crafted according to timeless Ayurvedic principles.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollToSection('shop')}
                className="group flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                Explore Formulations
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('dosha-quiz')}
                className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all border border-white/30 hover:border-white/50"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                Find Your Dosha Type
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/15">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-white text-xs sm:text-sm font-bold ml-1">4.95 / 5.0</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-white/25" />
              <span className="text-white/80 text-xs sm:text-sm flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> Over 50,000+ Rejuvenated Souls
              </span>
            </div>
          </div>

          {/* Right Column: Visual Hero Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Card Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-cream/10 backdrop-blur-md group">
                <img
                  src="https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80"
                  alt="Pure Organic Ayurvedic Botanicals"
                  className="w-full h-[400px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Image Overlay Banner */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="inline-block text-[10px] uppercase font-bold tracking-widest bg-emerald-500 text-white px-3 py-1 rounded-full mb-2">
                    Rasayana Elixir
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mb-1">Cold-Milled Ashwagandha</h3>
                  <p className="text-xs text-white/80 line-clamp-2">
                    Harvested at peak lunar potency to calm nervous energy and nourish Ojas.
                  </p>
                </div>
              </div>

              {/* Floating Badge 1 - Top Left */}
              <div className="absolute -top-5 -left-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 hidden sm:flex animate-bounce-slow">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-900">100% Organically Grown</span>
                  <span className="block text-[11px] text-gray-500">Free of Heavy Metals & Synthetics</span>
                </div>
              </div>

              {/* Floating Badge 2 - Bottom Right */}
              <div className="absolute -bottom-6 -right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-gray-900">Tri-Dosha Balancing</span>
                  <span className="block text-[11px] text-gray-500">Vata • Pitta • Kapha Approved</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Organic Bottom Curve Divider */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" className="w-full h-auto fill-white">
          <path d="M0,80 L0,40 Q720,0 1440,40 L1440,80 Z" />
        </svg>
      </div>
    </section>
  );
}
