import { Leaf, Recycle, TreePine, Droplets, Award, Globe } from 'lucide-react';

const promises = [
  { icon: Leaf, text: '100% Organic' },
  { icon: Recycle, text: 'Zero Waste' },
  { icon: TreePine, text: 'Plant a Tree' },
  { icon: Droplets, text: 'Water Neutral' },
];

export default function SustainableSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary to-primary-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Our Sustainable Promise</span>
            </span>

            <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
              Healing the Planet,
              <span className="block text-accent-light">One Product at a Time</span>
            </h2>

            <p className="text-white/80 text-lg mb-10 leading-relaxed">
              We believe wellness and sustainability go hand in hand. Every product we create is designed with respect for nature and commitment to leaving a positive footprint on our planet.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {promises.map((promise) => (
                <div
                  key={promise.text}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4"
                >
                  <promise.icon className="w-5 h-5 text-accent-light" />
                  <span className="font-medium">{promise.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-4xl font-bold text-accent-light">50K+</p>
                <p className="text-white/60 text-sm">Trees Planted</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent-light">100%</p>
                <p className="text-white/60 text-sm">Carbon Neutral</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent-light">Zero</p>
                <p className="text-white/60 text-sm">Plastic Packaging</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-3xl transform rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=800&auto=format&fit=crop&q=80"
              alt="Sustainable organic herb farm"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-text-primary">B Corp Certified</p>
                  <p className="text-sm text-text-muted">Meeting highest standards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
