import { useState } from 'react';
import { Star, ShoppingBag, Eye, Filter, Check, Heart } from 'lucide-react';
import { Product } from '../types/ayurveda';
import { useCart } from '../context/CartContext';

export const allProducts: Product[] = [
  {
    id: 1,
    name: 'Ashwagandha Root Powder',
    sanskritName: 'Withania Somnifera',
    category: 'Adaptogens',
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.9,
    reviews: 856,
    tag: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80',
    dosha: 'Tridoshic',
    shortDesc: 'Pure organic Ashwagandha root powder to reduce stress and boost vitality.',
    description: 'Harvested from certified organic farms in Rajasthan, our Ashwagandha root is cold-milled to retain maximum potency. It calms the nervous system, supports healthy cortisol levels, and boosts endurance.',
    benefits: ['Reduces stress & anxiety', 'Enhances physical stamina', 'Promotes restful sleep'],
    ingredients: ['100% Pure Organic Ashwagandha Root Powder (Withania Somnifera)'],
    usage: 'Mix 1/2 tsp (3g) in warm milk or warm water before bedtime.'
  },
  {
    id: 2,
    name: 'Organic Turmeric & Curcumin Capsules',
    sanskritName: 'Haridra Powder',
    category: 'Dosha Balancers',
    price: 29.99,
    originalPrice: 34.99,
    rating: 4.8,
    reviews: 642,
    tag: 'New Formula',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&auto=format&fit=crop&q=80',
    dosha: 'Kapha',
    shortDesc: 'Potent golden turmeric with piperine for maximum bioavailability.',
    description: 'Ayurvedic Haridra (Turmeric) enriched with 95% standardized Curcuminoids and organic Black Pepper extract. Supports joint comfort, healthy inflammatory response, and glowing skin.',
    benefits: ['Joint & mobility support', 'Powerful antioxidant defense', 'Enhances skin radiance'],
    ingredients: ['Organic Turmeric Root', 'Curcumin Extract 95%', 'Organic Black Pepper Extract'],
    usage: 'Take 2 capsules daily with warm water or meals.'
  },
  {
    id: 3,
    name: 'Tulsi Holy Basil Botanical Extract',
    sanskritName: 'Ocimum Sanctum',
    category: 'Herbal Teas',
    price: 19.99,
    rating: 4.7,
    reviews: 423,
    tag: 'Organic',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80',
    dosha: 'Vata',
    shortDesc: 'Sacred Basil extract for respiratory clarity and spirit uplifting.',
    description: 'Regarded as the "Queen of Herbs" in Ayurveda, Tulsi balances energy centers, promotes clear respiration, and provides adaptogenic stress relief.',
    benefits: ['Supports immune immunity', 'Soothes throat & lungs', 'Uplifts mood & mental clarity'],
    ingredients: ['Krishna Tulsi', 'Rama Tulsi', 'Vana Tulsi Leaf Extracts'],
    usage: 'Add 15-20 drops in warm water or herbal tea twice daily.'
  },
  {
    id: 4,
    name: 'Triphala Digestive Elixir',
    sanskritName: 'Three Fruits Formula',
    category: 'Digestive',
    price: 22.99,
    rating: 4.9,
    reviews: 521,
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=600&auto=format&fit=crop&q=80',
    dosha: 'Tridoshic',
    shortDesc: 'Synergistic blend of Amla, Haritaki, and Bibhitaki for gut health.',
    description: 'Triphala is the premier rejuvenative formula in Ayurveda. It gently cleanses the digestive tract, promotes regular elimination, and nourishes internal organs.',
    benefits: ['Supports healthy digestion', 'Gentle internal cleansing', 'Rich in natural Vitamin C'],
    ingredients: ['Organic Amla Fruit', 'Organic Haritaki Fruit', 'Organic Bibhitaki Fruit'],
    usage: 'Take 2 capsules or 1/2 tsp with warm water before sleep.'
  },
  {
    id: 5,
    name: 'Kumkumadi Saffron Facial Oil',
    sanskritName: 'Miraculous Beauty Elixir',
    category: 'Skincare',
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.95,
    reviews: 312,
    tag: 'Luxury',
    image: 'https://images.unsplash.com/photo-1608248597349-4349027b77b4?w=600&auto=format&fit=crop&q=80',
    dosha: 'Pitta-Kapha',
    shortDesc: 'Traditional 26-herb facial oil infused with Kashmiri Saffron.',
    description: 'Crafted according to authentic Ashtanga Hridayam scriptures, this golden night serum brightens complexion, reduces hyperpigmentation, and imparts a youthful glow.',
    benefits: ['Illuminates dull skin', 'Fades dark spots', 'Deep hydration without clogging pores'],
    ingredients: ['Kashmiri Saffron', 'Sandalwood', 'Lotus Stamen', 'Sesame Seed Base Oil'],
    usage: 'Gently massage 3-4 drops onto cleansed face and neck before bedtime.'
  },
  {
    id: 6,
    name: 'Brahmi & Shankhpushpi Mind Tonic',
    sanskritName: 'Bacopa Monnieri',
    category: 'Adaptogens',
    price: 27.99,
    rating: 4.85,
    reviews: 289,
    tag: 'Focus',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80',
    dosha: 'Pitta',
    shortDesc: 'Nootropic Ayurvedic brain elixir for focus, memory, and calm focus.',
    description: 'Brahmi (Bacopa Monnieri) combined with Shankhpushpi acts as a natural medhya rasayana—enhancing memory retention, concentration, and reducing mental fatigue.',
    benefits: ['Enhances memory retention', 'Calms overactive thoughts', 'Improves focus under stress'],
    ingredients: ['Organic Brahmi Powder', 'Shankhpushpi Extract', 'Gotu Kola Leaf'],
    usage: 'Take 1 tsp with warm water or honey every morning.'
  },
  {
    id: 7,
    name: 'Shatavari Hormonal Balance Powder',
    sanskritName: 'Asparagus Racemosus',
    category: 'Dosha Balancers',
    price: 25.99,
    rating: 4.9,
    reviews: 410,
    tag: 'Women Wellness',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600&auto=format&fit=crop&q=80',
    dosha: 'Pitta',
    shortDesc: 'Rejuvenative herb for female vitality, reproductive balance, and grace.',
    description: 'Known as the "She Who Possesses a Hundred Husbands", Shatavari nourishes tissues, supports hormonal harmony, and soothes Pitta aggravation.',
    benefits: ['Supports female hormonal balance', 'Nourishes reproductive tissue', 'Soothes digestive heat'],
    ingredients: ['100% Organic Shatavari Root Powder'],
    usage: 'Mix 1 tsp with warm almond milk or water in the morning.'
  },
  {
    id: 8,
    name: 'Shilajit Mineral Resin Drop',
    sanskritName: 'Asphaltum Punjabianum',
    category: 'Adaptogens',
    price: 54.99,
    originalPrice: 65.00,
    rating: 4.97,
    reviews: 934,
    tag: 'Pure Himalayan',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&auto=format&fit=crop&q=80',
    dosha: 'Tridoshic',
    shortDesc: 'Authentic Himalayan resin packed with 84+ ionic trace minerals and fulvic acid.',
    description: 'Purified via traditional Surya Tapi (Sun Drying) method, our Himalayan Shilajit boosts ATP energy production, cellular rejuvenation, and mineral absorption.',
    benefits: ['Boosts natural energy & stamina', 'High Fulvic Acid content', 'Supports cellular renewal'],
    ingredients: ['100% Pure Purified Himalayan Shilajit Resin'],
    usage: 'Dissolve a pea-sized portion (300mg) in warm water, tea, or milk daily.'
  },
  {
    id: 9,
    name: 'Golden Milk Turmeric Chai Loose Tea',
    sanskritName: 'Golden Milk Blend',
    category: 'Herbal Teas',
    price: 18.99,
    rating: 4.8,
    reviews: 378,
    tag: 'Comforting',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80',
    dosha: 'Tridoshic',
    shortDesc: 'Warming infusion of Golden Turmeric, Green Cardamom, Ginger & Cinnamon.',
    description: 'A comforting blend formulated to ignite Agni (digestive fire) without exciting Pitta. Perfect evening brew for relaxation and immunity support.',
    benefits: ['Warming & grounding', 'Promotes restful slumber', 'Supports joint & gut health'],
    ingredients: ['Organic Lakadong Turmeric', 'Green Cardamom', 'Ceylon Cinnamon', 'Ginger Root'],
    usage: 'Steep 1 tbsp in hot milk/water for 5-7 minutes. Add honey to taste.'
  },
  {
    id: 10,
    name: 'Jatashansi Cold-Pressed Hair Oil',
    sanskritName: 'Bhringraj & Neem Oil',
    category: 'Skincare',
    price: 32.99,
    rating: 4.9,
    reviews: 267,
    tag: 'Hair Care',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
    dosha: 'Pitta',
    shortDesc: 'Scalp oil infused with Bhringraj, Amla, and Coconut oil to reduce hair fall.',
    description: 'Bhringraj ("King of Hair") slow-cooked in sesame and virgin coconut oil. Cools excess head heat, prevents premature graying, and strengthens hair follicles.',
    benefits: ['Promotes thick hair growth', 'Cools scalp & relaxes mind', 'Prevents dryness & split ends'],
    ingredients: ['Bhringraj Extract', 'Amla', 'Brahmi', 'Cold-pressed Coconut & Sesame Oils'],
    usage: 'Massage into scalp 2 hours before washing or overnight once a week.'
  },
  {
    id: 11,
    name: 'Complete Tri-Dosha Wellness Starter Kit',
    sanskritName: 'Ayurvedic Essentials Set',
    category: 'Wellness Kits',
    price: 89.99,
    originalPrice: 110.00,
    rating: 5.0,
    reviews: 184,
    tag: 'Best Value',
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&auto=format&fit=crop&q=80',
    dosha: 'Tridoshic',
    shortDesc: 'Curated 4-piece starter set: Ashwagandha, Triphala, Golden Tea & Copper Tongue Scraper.',
    description: 'The ultimate kit for anyone starting their Ayurvedic lifestyle. Includes daily rasayanas, digestive cleansers, warming tea, and pure copper dinacharya tools.',
    benefits: ['All-in-one daily regimen', 'Saves 20% over individual items', 'Includes beginner ritual handbook'],
    ingredients: ['Ashwagandha (100g)', 'Triphala Capsules (60ct)', 'Golden Tea (150g)', 'Copper Tongue Scraper'],
    usage: 'Follow included step-by-step Daily Dinacharya Guide.'
  },
  {
    id: 12,
    name: 'Organic Neem Cleansing Leaf Powder',
    sanskritName: 'Azadirachta Indica',
    category: 'Digestive',
    price: 17.99,
    rating: 4.75,
    reviews: 198,
    tag: 'Detox',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop&q=80',
    dosha: 'Pitta-Kapha',
    shortDesc: 'Bitter purifying herb for blood detox, skin hygiene, and liver support.',
    description: 'Neem is renowned as nature’s defense against excess heat and toxins (Ama). It purifies the blood, clears skin blemishes, and balances sugar metabolisms.',
    benefits: ['Clears skin impurites', 'Purifies blood & liver', 'Reduces excess Pitta heat'],
    ingredients: ['100% Pure Organic Neem Leaf Powder'],
    usage: 'Take 1/4 tsp with warm water, or mix into a face mask paste.'
  }
];

const categories = ['All', 'Adaptogens', 'Dosha Balancers', 'Skincare', 'Herbal Teas', 'Digestive', 'Wellness Kits'];

export default function ProductsSection() {
  const { addToCart, setQuickViewProduct, selectedCategoryFilter, setSelectedCategoryFilter, wishlist, toggleWishlist } = useCart();
  const [selectedDosha, setSelectedDosha] = useState('All');
  const [addedId, setAddedId] = useState<number | null>(null);

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory = selectedCategoryFilter === 'All' || product.category === selectedCategoryFilter;
    const matchesDosha = selectedDosha === 'All' || product.dosha.includes(selectedDosha);
    return matchesCategory && matchesDosha;
  });

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section id="shop" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3 bg-primary/10 px-4 py-1 rounded-full">
            100% Organic & Ethically Harvested
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Nature's Ayurvedic Formulations
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base">
            Hand-crafted in accordance with ancient Ayurvedic texts using wildcrafted botanicals, cold-milled powders, and potent adaptogens.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-cream p-4 sm:p-6 rounded-3xl border border-earth-100 shadow-soft">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategoryFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategoryFilter === category
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white text-text-secondary hover:bg-earth-100 hover:text-text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Dosha Filter Selector */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Dosha:
            </span>
            <select
              value={selectedDosha}
              onChange={(e) => setSelectedDosha(e.target.value)}
              className="bg-white border border-gray-200 rounded-full px-4 py-2 text-xs font-medium text-text-primary focus:outline-none focus:border-primary shadow-xs"
            >
              <option value="All">All Doshas</option>
              <option value="Tridoshic">Tridoshic (All Types)</option>
              <option value="Vata">Vata Balancing</option>
              <option value="Pitta">Pitta Balancing</option>
              <option value="Kapha">Kapha Balancing</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const isFav = wishlist.some((p) => p.id === product.id);
            return (
              <div
                key={product.id}
                onClick={() => setQuickViewProduct(product)}
                className="group bg-cream rounded-3xl overflow-hidden shadow-soft hover:shadow-float transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between cursor-pointer border border-transparent hover:border-primary/20"
              >
                <div className="relative h-60 overflow-hidden bg-white/50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Tag Badge */}
                  {product.tag && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {product.tag}
                    </span>
                  )}

                  {/* Dosha Badge */}
                  <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-primary text-xs font-semibold px-2.5 py-1 rounded-lg shadow-sm">
                    {product.dosha}
                  </span>

                  {/* Wishlist Heart Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product);
                    }}
                    className={`absolute top-4 right-16 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md shadow-md transition-all ${
                      isFav ? 'bg-rose-500 text-white' : 'bg-white/90 text-text-muted hover:text-rose-500'
                    }`}
                    title="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                  </button>

                  {/* Quick View Floating Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuickViewProduct(product);
                    }}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-white shadow-md"
                    title="Quick View"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-text-primary">{product.rating}</span>
                      <span className="text-xs text-text-muted">({product.reviews})</span>
                    </div>
                    <span className="text-xs font-semibold text-primary/80 uppercase">
                      {product.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg text-text-primary mb-1 group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-xs text-text-muted mb-4 line-clamp-2 leading-relaxed">
                    {product.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-earth-100">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-primary">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-text-muted line-through">${product.originalPrice}</span>
                    )}
                  </div>

                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      addedId === product.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-primary text-white hover:bg-primary-dark hover:scale-105'
                    }`}
                    title="Add to Bag"
                  >
                    {addedId === product.id ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                  </button>
                </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Filter State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-cream rounded-3xl">
            <p className="text-lg font-serif text-text-primary mb-2">No formulations match your selection.</p>
            <p className="text-sm text-text-muted mb-4">Try clearing your category or dosha filter to see more products.</p>
            <button
              onClick={() => {
                setSelectedCategoryFilter('All');
                setSelectedDosha('All');
              }}
              className="px-6 py-2.5 bg-primary text-white rounded-full text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
