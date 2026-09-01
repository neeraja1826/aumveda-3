import { useState } from 'react';
import { ArrowRight, X, Sparkles, Leaf } from 'lucide-react';
import { Ingredient } from '../types/ayurveda';

const ingredients: Ingredient[] = [
  {
    name: 'Ashwagandha',
    sanskritName: 'Withania Somnifera',
    benefit: 'Stress Relief & Energy',
    description: 'Ancient adaptogen root for modern stress and stamina.',
    fullDetails: 'Ashwagandha (Indian Ginseng) is Ayurveda’s most revered Balya (strength-giving) and Rasayana (rejuvenative) herb. It calms the central nervous system, reduces cortisol, and supports adrenal vitality.',
    rasayana: 'Balya (Strength & Muscle Nourisher)',
    doshaImpact: 'Pacifies Vata & Kapha',
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Turmeric (Haridra)',
    sanskritName: 'Curcuma Longa',
    benefit: 'Anti-inflammatory & Glow',
    description: 'Golden root revered for joint health and skin radiance.',
    fullDetails: 'Haridra has been utilized for over 4,000 years in Vedic traditions to purify blood, promote glowing skin tone, and balance digestive heat without aggravating Pitta.',
    rasayana: 'Varnya (Complexion Enhancer) & Vishaghna (Toxin Purifier)',
    doshaImpact: 'Tridoshic (Balances Vata, Pitta, Kapha)',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Tulsi (Holy Basil)',
    sanskritName: 'Ocimum Sanctum',
    benefit: 'Immune & Respiratory Support',
    description: 'Sacred basil that promotes clear breathing and spirit calm.',
    fullDetails: 'Known as the "Incomparable One", Tulsi elevates mood, clears respiratory mucus, protects against environmental stressors, and purifies Prana (life force energy).',
    rasayana: 'Kasa-Svasahara (Respiratory Relief)',
    doshaImpact: 'Pacifies Vata & Kapha',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Neem',
    sanskritName: 'Azadirachta Indica',
    benefit: 'Skin Hygiene & Blood Detox',
    description: 'Nature’s premier bitter detoxifier and skin purifier.',
    fullDetails: 'Neem is known as "Arishta" in Sanskrit—meaning that which relieves sickness. It cools blood heat, clears skin blemishes, and balances liver enzymes.',
    rasayana: 'Kusthaghna (Skin Cleanser) & Raktashodhaka (Blood Purifier)',
    doshaImpact: 'Pacifies Pitta & Kapha',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Amla (Amalaki)',
    sanskritName: 'Phyllanthus Emblica',
    benefit: 'Vitamin C Powerhouse',
    description: 'Rejuvenating superfruit for immunity and longevity.',
    fullDetails: 'Amla contains one of the highest concentrations of natural Vitamin C on Earth. It contains 5 of the 6 Ayurvedic tastes (Rasa) and nourishes all 7 bodily tissues (Dhatus).',
    rasayana: 'Vayasthapana (Anti-Aging & Cellular Longevity)',
    doshaImpact: 'Pacifies All 3 Doshas (Tridoshic)',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Shilajit',
    sanskritName: 'Asphaltum Punjabianum',
    benefit: 'Vitality & Cellular Power',
    description: 'Himalayan mineral pitch rich in 84+ trace minerals.',
    fullDetails: 'Formed over centuries from compressed organic plant matter in high Himalayan rocks, Shilajit enhances mitochondrial ATP energy and transports nutrients into cells.',
    rasayana: 'Yogavahi (Bio-availability Enhancer)',
    doshaImpact: 'Balances Vata & Kapha',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Brahmi',
    sanskritName: 'Bacopa Monnieri',
    benefit: 'Nootropic & Mind Focus',
    description: 'Brain tonic for memory, focus, and nervous tranquility.',
    fullDetails: 'Named after Brahma (the creator god), Brahmi nurtures brain synapses, calms racing thoughts, and fosters deep meditation and speech clarity.',
    rasayana: 'Medhya Rasayana (Intellect & Memory Booster)',
    doshaImpact: 'Pacifies Pitta & Vata',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Shatavari',
    sanskritName: 'Asparagus Racemosus',
    benefit: 'Hormonal Harmony & Vitality',
    description: 'Nourishing root for female wellness and digestive cooling.',
    fullDetails: 'Shatavari moistens dry tissues, supports healthy reproductive balance, cools excess digestive fire, and promotes lactation and graceful aging.',
    rasayana: 'Stanyajanana & Reproductive Tonic',
    doshaImpact: 'Pacifies Pitta & Vata',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
  },
  {
    name: 'Kumkumadi Saffron',
    sanskritName: 'Crocus Sativus',
    benefit: 'Royal Radiance & Complexion',
    description: 'Precious crimson stigma for skin luminosity.',
    fullDetails: 'Saffron is Ayurveda’s royal beauty spice. Infused into facial oils, it improves microcirculation, evens out hyperpigmentation, and promotes golden skin radiance.',
    rasayana: 'Kanti Kara (Luminosity Enhancer)',
    doshaImpact: 'Tridoshic in small doses',
    image: 'https://images.unsplash.com/photo-1608248597349-4349027b77b4?w=500&auto=format&fit=crop&q=80',
  }
];

export default function IngredientsSection() {
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);

  return (
    <section id="ingredients" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-medium text-xs uppercase tracking-wider mb-3 bg-white px-4 py-1.5 rounded-full shadow-xs">
            Ayurvedic Pharmacopoeia
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Our Sacred Botanical Ingredients
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base">
            Every herb in AumVeda formulations is organically grown, wildcrafted at peak lunar potency, and tested for heavy metal purity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient, index) => (
            <div
              key={ingredient.name}
              onClick={() => setSelectedIngredient(ingredient)}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-float transition-all duration-500 hover:-translate-y-2 cursor-pointer border border-transparent hover:border-primary/20"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={ingredient.image}
                  alt={ingredient.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {ingredient.doshaImpact}
                </span>
              </div>

              <div className="p-6">
                <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-2">
                  {ingredient.benefit}
                </span>
                <h3 className="font-serif text-2xl text-text-primary mb-1 group-hover:text-primary transition-colors">
                  {ingredient.name}
                </h3>
                <p className="text-xs italic text-primary mb-3">({ingredient.sanskritName})</p>
                <p className="text-text-muted text-xs mb-4 line-clamp-2">{ingredient.description}</p>
                <div className="inline-flex items-center gap-2 text-primary font-semibold text-xs group-hover:gap-3 transition-all">
                  Explore Botanical Energetics
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredient Detail Modal */}
      {selectedIngredient && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-fade-in">
            <button
              onClick={() => setSelectedIngredient(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-white shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 overflow-hidden">
              <img
                src={selectedIngredient.image}
                alt={selectedIngredient.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-accent font-bold bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs mb-2 inline-block">
                    {selectedIngredient.doshaImpact}
                  </span>
                  <h3 className="font-serif text-3xl text-white">{selectedIngredient.name}</h3>
                  <p className="text-xs italic text-white/80 font-serif">Botanical: {selectedIngredient.sanskritName}</p>
                </div>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <h4 className="text-xs uppercase font-bold tracking-wider text-primary mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Classic Rasayana Classification
                </h4>
                <p className="text-sm font-semibold text-text-primary bg-cream p-3 rounded-xl border border-earth-100">
                  {selectedIngredient.rasayana}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-bold tracking-wider text-primary mb-2 flex items-center gap-1.5">
                  <Leaf className="w-4 h-4" /> Therapeutic Description
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedIngredient.fullDetails}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  onClick={() => setSelectedIngredient(null)}
                  className="px-6 py-2.5 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary-dark transition-colors"
                >
                  Close Botanical Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
