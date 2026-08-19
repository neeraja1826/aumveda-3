import { Star, ShoppingBag, Heart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Ashwagandha Root Powder',
    price: 24.99,
    rating: 4.9,
    reviews: 856,
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'Organic Turmeric Capsules',
    price: 29.99,
    rating: 4.8,
    reviews: 642,
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    name: 'Tulsi Holy Basil Extract',
    price: 19.99,
    rating: 4.7,
    reviews: 423,
    tag: null,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    name: 'Triphala Digestive Blend',
    price: 22.99,
    rating: 4.9,
    reviews: 521,
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=600&auto=format&fit=crop&q=80',
  },
];

export default function ProductsSection() {
  return (
    <section id="shop" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Recommended for You
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Nature's Best Sellers
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Our most loved products, chosen by thousands for their quality and effectiveness.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-cream rounded-3xl overflow-hidden hover:shadow-card transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.tag}
                  </span>
                )}
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-white">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="text-sm font-medium text-text-primary">{product.rating}</span>
                  <span className="text-sm text-text-muted">({product.reviews})</span>
                </div>

                <h3 className="font-medium text-text-primary mb-3 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">${product.price}</span>
                  <button className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors">
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-medium transition-all">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
