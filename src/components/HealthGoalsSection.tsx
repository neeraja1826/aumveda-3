import { Moon, Sun, Activity, Heart, Brain, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const healthGoals = [
  {
    icon: Activity,
    title: 'Better Sleep',
    category: 'Adaptogens',
    description: 'Natural remedies for restful nights',
    products: 12,
    color: 'from-indigo-500/20 to-purple-500/20',
  },
  {
    icon: Sun,
    title: 'More Energy',
    category: 'Adaptogens',
    description: 'Boost vitality without caffeine',
    products: 18,
    color: 'from-amber-500/20 to-orange-500/20',
  },
  {
    icon: Brain,
    title: 'Mental Focus',
    category: 'Adaptogens',
    description: 'Sharpen mind and concentration',
    products: 15,
    color: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    icon: Heart,
    title: 'Stress Relief',
    category: 'Dosha Balancers',
    description: 'Calm the nervous system',
    products: 21,
    color: 'from-rose-500/20 to-pink-500/20',
  },
  {
    icon: Sparkles,
    title: 'Glowing Skin',
    category: 'Skincare',
    description: 'Radiance from within',
    products: 14,
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: Moon,
    title: 'Detox & Cleanse',
    category: 'Digestive',
    description: 'Purify body naturally',
    products: 9,
    color: 'from-violet-500/20 to-purple-500/20',
  },
];

export default function HealthGoalsSection() {
  const { setSelectedCategoryFilter } = useCart();

  const handleGoalClick = (categoryName: string) => {
    setSelectedCategoryFilter(categoryName);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block text-primary font-medium text-xs uppercase tracking-wider mb-3 bg-primary/10 px-4 py-1.5 rounded-full">
            Shop by Goal
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            What's Your Health Goal?
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-sm sm:text-base">
            Find the perfect products tailored to your wellness journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {healthGoals.map((goal, index) => (
            <button
              key={goal.title}
              onClick={() => handleGoalClick(goal.category)}
              className={`group relative bg-gradient-to-br ${goal.color} rounded-3xl p-8 text-left hover:shadow-card transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer border border-transparent hover:border-primary/20`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-soft flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <goal.icon className="w-7 h-7 text-primary" />
              </div>

              <h3 className="font-serif text-xl text-text-primary mb-2">{goal.title}</h3>
              <p className="text-text-secondary text-sm mb-4">{goal.description}</p>
              <span className="text-xs font-bold text-primary bg-white/80 px-3 py-1 rounded-full shadow-xs">
                Browse {goal.products} Formulations →
              </span>

              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
