import { ArrowRight, Leaf, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-moss">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />

      <div className="absolute top-1/4 right-10 w-20 h-20 bg-primary/20 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8">
            <Leaf className="w-4 h-4 text-primary-light" />
            <span className="text-sm text-white/90 font-medium">100% Natural & Organic</span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Wellness Begins
            <span className="block text-primary-light">with Nature.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            Discover the ancient wisdom of Ayurveda with our carefully crafted products,
            made from the purest herbs sourced directly from nature.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="group flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Explore Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-medium transition-all border border-white/20">
              Learn About Ayurveda
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
              <span className="text-white/80 ml-2 text-sm">4.9/5 (2,500+ reviews)</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/30" />
            <span className="text-white/80 text-sm">Trusted by 50,000+ customers</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/60 text-xs uppercase tracking-wider">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" className="w-full h-auto fill-cream">
          <path d="M0,100 L0,60 Q720,0 1440,60 L1440,100 Z" />
        </svg>
      </div>
    </section>
  );
}
