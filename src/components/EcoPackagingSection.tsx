import { Package, Leaf, Recycle, Check } from 'lucide-react';

const features = [
  '100% Recyclable Materials',
  'Biodegradable Packaging',
  'Soy-Based Printing Inks',
  'Plastic-Free Shipping',
  'Compostable Packing Peanuts',
  'Reusable Glass Containers',
];

export default function EcoPackagingSection() {
  return (
    <section className="py-24 bg-natural">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-4 bg-gradient-to-br from-primary/10 to-moss/10 rounded-3xl" />
            <img
              src="https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=800&auto=format&fit=crop&q=80"
              alt="Sustainable eco-friendly packaging"
              className="relative rounded-3xl shadow-card w-full h-[450px] object-cover"
            />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center">
              <Package className="w-7 h-7 text-primary" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-primary rounded-2xl shadow-soft flex items-center justify-center">
              <Recycle className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 text-primary font-medium text-sm uppercase tracking-wider mb-4">
              <Leaf className="w-4 h-4" />
              Eco Packaging
            </span>

            <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-6">
              Packaging That
              <span className="text-primary"> Cares</span>
            </h2>

            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              Every element of our packaging is thoughtfully designed to minimize environmental impact while protecting the purity of our products.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-text-primary">{feature}</span>
                </div>
              ))}
            </div>

            <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all">
              Learn About Our Impact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
