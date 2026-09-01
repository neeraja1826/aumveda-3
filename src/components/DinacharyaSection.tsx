import { useState } from 'react';
import { Sun, Sunset, Moon, Coffee, Sparkles, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { allProducts } from './ProductsSection';

interface RoutinePhase {
  id: string;
  timeWindow: string;
  doshaCycle: string;
  title: string;
  icon: any;
  summary: string;
  rituals: {
    name: string;
    sanskritName: string;
    description: string;
    benefit: string;
  }[];
  recommendedProductId: number;
}

const routinePhases: RoutinePhase[] = [
  {
    id: 'morning',
    timeWindow: '6:00 AM – 10:00 AM',
    doshaCycle: 'Brahma Muhurta & Kapha Time',
    title: 'Dawn Awakening & Cleansing',
    icon: Sun,
    summary: 'Awaken before sunrise during Brahma Muhurta (creator time) to purge accumulated overnight toxins (Ama) and awaken digestive fire.',
    rituals: [
      {
        name: 'Jivha Nirlekhana (Tongue Scraping)',
        sanskritName: 'Jivha Nirlekhana',
        description: 'Gently scrape the tongue 7-10 times from back to front using pure copper scraper.',
        benefit: 'Removes overnight white oral toxin film and stimulates internal organs.'
      },
      {
        name: 'Gandusha (Oil Pulling)',
        sanskritName: 'Gandusha',
        description: 'Swish 1 tbsp of cold-pressed organic sesame or coconut oil for 10-15 minutes.',
        benefit: 'Strengthens teeth and gums, draws toxins from cranial nerves, improves voice.'
      },
      {
        name: 'Abhyanga (Warm Oil Massage)',
        sanskritName: 'Abhyanga',
        description: 'Massage warm herbal oil into skin from head to toe using rhythmic downward strokes before bathing.',
        benefit: 'Grounds Vata dosha, lubricates joints, and enhances lymphatic circulation.'
      }
    ],
    recommendedProductId: 11 // Complete Tri-Dosha Kit
  },
  {
    id: 'midday',
    timeWindow: '10:00 AM – 2:00 PM',
    doshaCycle: 'Pitta Time (Peak Agni)',
    title: 'Midday Vitality & Nourishment',
    icon: Coffee,
    summary: 'When the solar sun is highest, internal digestive fire (Agni) peaks. Consume your largest, most nourishing meal of the day now.',
    rituals: [
      {
        name: 'Agni Dipana (Digestive Activation)',
        sanskritName: 'Deepana',
        description: 'Sip warm water infused with ginger slices 15 minutes before eating.',
        benefit: 'Prepares stomach enzymes for optimal absorption of nutrients.'
      },
      {
        name: 'Mindful Eating (Sattvic Feeding)',
        sanskritName: 'Ahara Niyama',
        description: 'Eat sitting down in a peaceful setting without digital screens or stress.',
        benefit: 'Prevents indigestion and ensures food turns into vital Ojas energy rather than Ama.'
      },
      {
        name: 'Shatapadi (100 Gentle Steps)',
        sanskritName: 'Shatapadi',
        description: 'Walk leisurely for 100 paces after finishing lunch.',
        benefit: 'Aids stomach motility without overexerting cardiac system.'
      }
    ],
    recommendedProductId: 4 // Triphala Elixir
  },
  {
    id: 'evening',
    timeWindow: '2:00 PM – 6:00 PM',
    doshaCycle: 'Vata Time (Movement & Focus)',
    title: 'Afternoon Mind Balance & Adaptogens',
    icon: Sunset,
    summary: 'Vata energy reigns in late afternoon. Counter nervous fatigue and mental scatter with warm herbal teas and grounding adaptogens.',
    rituals: [
      {
        name: 'Pranayama (Alternate Nostril Breath)',
        sanskritName: 'Nadi Shodhana',
        description: 'Practice 5-10 minutes of gentle rhythmic alternate nostril breathing.',
        benefit: 'Balances left and right brain hemispheres and reduces nervous anxiety.'
      },
      {
        name: 'Adaptogenic Teatime',
        sanskritName: 'Rasayana Sevana',
        description: 'Enjoy a hot cup of Tulsi Holy Basil or Ashwagandha tea.',
        benefit: 'Re-energizes cellular mitochondria without caffeine crashes.'
      }
    ],
    recommendedProductId: 1 // Ashwagandha Root Powder
  },
  {
    id: 'night',
    timeWindow: '6:00 PM – 10:00 PM',
    doshaCycle: 'Kapha Time (Wind-down & Sleep)',
    title: 'Nightfall Relaxation & Sleep Sanctuary',
    icon: Moon,
    summary: 'Prepare for deep cellular healing. Sleep by 10:00 PM before Pitta midnight liver purification begins.',
    rituals: [
      {
        name: 'Golden Milk Elixir',
        sanskritName: 'Haldi Doodh',
        description: 'Sip warm milk cooked with golden turmeric, nutmeg, cardamom, and a touch of ghee.',
        benefit: 'Calms central nervous system and promotes deep REM restorative sleep.'
      },
      {
        name: 'Padabhyanga (Foot Massage)',
        sanskritName: 'Padabhyanga',
        description: 'Massage warm sesame oil or ghee onto soles of feet before sleeping.',
        benefit: 'Draws excess heat down from eyes and head, inducing peaceful sleep.'
      }
    ],
    recommendedProductId: 9 // Golden Milk Turmeric Tea
  }
];

export default function DinacharyaSection() {
  const [activePhaseId, setActivePhaseId] = useState('morning');
  const { setQuickViewProduct } = useCart();

  const activePhase = routinePhases.find((p) => p.id === activePhaseId) || routinePhases[0];
  const pairedProduct = allProducts.find((p) => p.id === activePhase.recommendedProductId);

  return (
    <section id="dinacharya" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-primary font-medium text-xs uppercase tracking-wider mb-3 bg-primary/10 px-4 py-1.5 rounded-full">
            Ancient Daily Routine Rituals
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            The Sacred Dinacharya Schedule
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-base">
            Aligning your daily biological rhythm with nature's solar clock brings boundless vitality, mental clarity, and longevity.
          </p>
        </div>

        {/* Phase Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {routinePhases.map((phase) => {
            const Icon = phase.icon;
            const isActive = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                onClick={() => setActivePhaseId(phase.id)}
                className={`p-6 rounded-3xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-lg -translate-y-1'
                    : 'bg-cream text-text-primary border-earth-100 hover:bg-earth-100'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isActive ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${isActive ? 'bg-white/20 text-white' : 'bg-white text-text-muted'}`}>
                    {phase.timeWindow.split('–')[0]}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg mb-1">{phase.title}</h3>
                  <span className={`text-xs block ${isActive ? 'text-white/80' : 'text-text-muted'}`}>
                    {phase.doshaCycle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Content */}
        <div className="bg-cream rounded-3xl p-8 md:p-12 border border-earth-100 shadow-soft grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                {activePhase.timeWindow}
              </span>
              <span className="text-xs text-text-muted italic">{activePhase.doshaCycle}</span>
            </div>

            <h3 className="font-serif text-3xl text-text-primary mb-4">{activePhase.title}</h3>
            <p className="text-text-secondary text-sm md:text-base mb-8 leading-relaxed">
              {activePhase.summary}
            </p>

            <div className="space-y-4">
              {activePhase.rituals.map((ritual, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    0{idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-serif text-base text-text-primary">{ritual.name}</h4>
                      <span className="text-[10px] italic text-primary">({ritual.sanskritName})</span>
                    </div>
                    <p className="text-xs text-text-secondary mb-2 leading-relaxed">{ritual.description}</p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary bg-primary/5 px-2.5 py-1 rounded-md">
                      <Sparkles className="w-3.5 h-3.5" /> Benefit: {ritual.benefit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Companion Product */}
          {pairedProduct && (
            <div className="bg-white p-6 rounded-3xl border border-earth-100 shadow-card flex flex-col justify-between h-full">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-accent-dark bg-accent/20 px-3 py-1 rounded-full mb-4 inline-block">
                  Ritual Companion Formulation
                </span>
                <img
                  src={pairedProduct.image}
                  alt={pairedProduct.name}
                  className="w-full h-44 object-cover rounded-2xl mb-4 bg-cream"
                />
                <h4 className="font-serif text-xl text-text-primary mb-1">{pairedProduct.name}</h4>
                <p className="text-xs text-text-muted mb-4">{pairedProduct.shortDesc}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-primary">${pairedProduct.price}</span>
                  <span className="text-xs text-text-muted bg-cream px-2 py-1 rounded-md">
                    {pairedProduct.dosha} Balancing
                  </span>
                </div>
              </div>

              <button
                onClick={() => setQuickViewProduct(pairedProduct)}
                className="w-full py-3 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                View Formulation Specs
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
