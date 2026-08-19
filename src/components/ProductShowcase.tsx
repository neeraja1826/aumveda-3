import { ArrowRight, Star, ShoppingBag } from 'lucide-react';

const showcaseProduct = {
  name: 'Premium Wellness Collection',
  tagline: 'Complete Ayurvedic Care',
  price: 149.99,
  originalPrice: 199.99,
  rating: 4.9,
  reviews: 1243,
  features: [
    '6 Premium Products',
    '30-Day Supply',
    'Free Consultation',
    'Eco-Friendly Packaging',
  ],
};

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-gradient-to-br from-cream via-moss/10 to-cream relative overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[3rem] shadow-float overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-80 lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&auto=format&fit=crop&q=80"
                alt={showcaseProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
              <span className="absolute top-8 left-8 bg-accent text-accent-foreground text-sm font-bold px-4 py-2 rounded-full">
                Save 25%
              </span>
            </div>

            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
                Featured Collection
              </span>

              <h2 className="font-serif text-4xl lg:text-5xl text-text-primary mb-3">
                {showcaseProduct.name}
              </h2>

              <p className="text-text-secondary text-lg mb-6">
                {showcaseProduct.tagline}
              </p>

              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-text-primary font-medium">{showcaseProduct.rating}</span>
                <span className="text-text-muted">({showcaseProduct.reviews} reviews)</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {showcaseProduct.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-text-secondary">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-4xl font-bold text-primary">${showcaseProduct.price}</span>
                <span className="text-xl text-text-muted line-through">${showcaseProduct.originalPrice}</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg hover:shadow-xl">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-medium transition-all">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
