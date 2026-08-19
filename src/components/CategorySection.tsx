import { Flower2, Pill, Droplets, Coffee, SprayCan, Heart } from 'lucide-react';

const categories = [
  {
    name: 'Herbs & Powders',
    icon: Flower2,
    count: 45,
    color: 'bg-primary/10 text-primary',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=300&auto=format&fit=crop&q=80',
  },
  {
    name: 'Supplements',
    icon: Pill,
    count: 32,
    color: 'bg-accent/10 text-accent-dark',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=80',
  },
  {
    name: 'Essential Oils',
    icon: Droplets,
    count: 28,
    color: 'bg-moss/20 text-moss-dark',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&auto=format&fit=crop&q=80',
  },
  {
    name: 'Herbal Teas',
    icon: Coffee,
    count: 24,
    color: 'bg-secondary/10 text-secondary',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=300&auto=format&fit=crop&q=80',
  },
  {
    name: 'Skincare',
    icon: SprayCan,
    count: 36,
    color: 'bg-leaf/10 text-leaf',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=300&auto=format&fit=crop&q=80',
  },
  {
    name: 'Wellness Kits',
    icon: Heart,
    count: 18,
    color: 'bg-destructive/10 text-destructive',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=300&auto=format&fit=crop&q=80',
  },
];

export default function CategorySection() {
  return (
    <section className="bg-cream py-20 -mt-1">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Shop by Category
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Explore Our Collections
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Discover our carefully curated range of Ayurvedic products designed to support your holistic wellness journey.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <button
              key={category.name}
              className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-2 text-center flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-28 w-full overflow-hidden bg-cream">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className={`absolute bottom-2 left-2 p-1.5 rounded-lg ${category.color} bg-white/90 shadow-sm backdrop-blur-xs`}>
                  <category.icon className="w-4 h-4" />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-center">
                <h3 className="font-medium text-text-primary mb-1 text-sm group-hover:text-primary transition-colors">{category.name}</h3>
                <span className="text-xs text-text-muted">{category.count} Products</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
