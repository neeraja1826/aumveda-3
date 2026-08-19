import { Play, Volume2 } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Our Story
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            From Farm to Wellness
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Discover how we source, process, and deliver nature's finest herbs to your doorstep.
          </p>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-float group cursor-pointer max-w-5xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&auto=format&fit=crop&q=80"
            alt="Aumveda wellness journey video thumbnail"
            className="w-full h-[300px] md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />

          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 md:w-10 md:h-10 text-primary fill-primary ml-1" />
            </button>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
            <div className="bg-white/90 backdrop-blur-sm rounded-full px-5 py-2">
              <span className="text-sm font-medium text-text-primary">Watch Our Story • 3:45</span>
            </div>
            <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Volume2 className="w-5 h-5 text-text-primary" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
