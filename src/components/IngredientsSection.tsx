import { ArrowRight } from 'lucide-react';

const ingredients = [
  {
    name: 'Ashwagandha',
    benefit: 'Stress Relief & Energy',
    description: 'Ancient adaptogen for modern stress',
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Turmeric',
    benefit: 'Anti-inflammatory',
    description: 'Golden root of wellness',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Tulsi',
    benefit: 'Immune Support',
    description: 'Sacred basil for inner balance',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Neem',
    benefit: 'Skin & Detox',
    description: "Nature's purifier",
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Amla',
    benefit: 'Vitamin C Powerhouse',
    description: 'The rejuvenating fruit',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Shilajit',
    benefit: 'Vitality & Strength',
    description: 'Mountain mineral essence',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=80',
  },
];

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto fill-white">
          <path d="M0,0 L1440,0 L1440,30 Q720,60 0,30 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Featured Ingredients
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Powered by Nature
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Discover the potent herbs that have been used for centuries in Ayurvedic medicine.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient, index) => (
            <div
              key={ingredient.name}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-float transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="p-6">
                <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                  {ingredient.benefit}
                </span>
                <h3 className="font-serif text-2xl text-text-primary mb-2">{ingredient.name}</h3>
                <p className="text-text-muted text-sm mb-4">{ingredient.description}</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full h-auto fill-white">
          <path d="M0,60 L0,30 Q720,0 1440,30 L1440,60 Z" />
        </svg>
      </div>
    </section>
  );
}
