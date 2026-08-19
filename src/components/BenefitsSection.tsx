import { Shield, Sparkles, Leaf, Heart, Brain, Zap } from 'lucide-react';

const benefits = [
  { icon: Shield, title: 'Boosts Immunity', description: "Natural herbs strengthen your body's defense system" },
  { icon: Sparkles, title: 'Radiant Skin', description: 'Ancient formulas for naturally glowing skin' },
  { icon: Brain, title: 'Mental Clarity', description: 'Enhance focus and cognitive function naturally' },
  { icon: Heart, title: 'Heart Health', description: 'Support cardiovascular wellness with herbs' },
  { icon: Zap, title: 'Natural Energy', description: 'Sustainable vitality without crashes' },
  { icon: Leaf, title: 'Digestive Health', description: 'Balance your gut for overall wellness' },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-moss/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-moss/20 rounded-3xl transform rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80"
              alt="Woman practicing yoga and meditation in peaceful nature"
              className="relative rounded-3xl shadow-float w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-card max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-text-primary">5000+ Years</p>
                  <p className="text-sm text-text-muted">of Ayurvedic Wisdom</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Why Ayurveda
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-6">
              The Natural Path to
              <span className="text-primary"> Holistic Health</span>
            </h2>
            <p className="text-text-secondary text-lg mb-10 leading-relaxed">
              Ayurveda, the science of life, offers time-tested solutions for modern wellness challenges. Our products harness these ancient principles to help you achieve balance in body, mind, and spirit.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-cream flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-1">{benefit.title}</h4>
                    <p className="text-sm text-text-muted">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
