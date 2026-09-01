import { useState } from 'react';
import { Sparkles, Wind, Flame, Mountain, RotateCcw, CheckCircle2, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { allProducts } from './ProductsSection';

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    dosha: 'vata' | 'pitta' | 'kapha';
  }[];
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: 'How would you describe your typical body frame and energy level?',
    options: [
      { text: 'Slender, quick-moving, variable energy, prone to feeling cold', dosha: 'vata' },
      { text: 'Medium build, athletic, strong metabolism, intense energy', dosha: 'pitta' },
      { text: 'Sturdy/broad frame, calm steady energy, high physical endurance', dosha: 'kapha' }
    ]
  },
  {
    id: 2,
    question: 'When under stress or workload pressure, how do you usually react?',
    options: [
      { text: 'Anxiety, restlessness, overthinking, trouble sleeping', dosha: 'vata' },
      { text: 'Irritability, impatience, heat/anger, perfectionism', dosha: 'pitta' },
      { text: 'Complacency, heavy fatigue, emotional comfort eating, resistance to change', dosha: 'kapha' }
    ]
  },
  {
    id: 3,
    question: 'What is your digestive fire (Agni) and appetite like?',
    options: [
      { text: 'Irregular appetite, prone to bloating, gas, or dryness', dosha: 'vata' },
      { text: 'Strong intense hunger, acidic digestive heat, irritable if meals are delayed', dosha: 'pitta' },
      { text: 'Slow steady digestion, can easily skip meals without feeling weak', dosha: 'kapha' }
    ]
  },
  {
    id: 4,
    question: 'What type of weather or environment do you feel most comfortable in?',
    options: [
      { text: 'Warm, cozy, humid weather (dislike cold wind and dry air)', dosha: 'vata' },
      { text: 'Cool breezes, air-conditioned rooms (dislike extreme heat and humidity)', dosha: 'pitta' },
      { text: 'Warm, dry, sunny climates (dislike cold damp rainy weather)', dosha: 'kapha' }
    ]
  }
];

export default function DoshaQuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({ vata: 0, pitta: 0, kapha: 0 });
  const [quizCompleted, setQuizCompleted] = useState(false);
  const { setQuickViewProduct } = useCart();

  const handleSelectOption = (dosha: 'vata' | 'pitta' | 'kapha') => {
    const updatedScores = { ...scores, [dosha]: scores[dosha] + 1 };
    setScores(updatedScores);

    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ vata: 0, pitta: 0, kapha: 0 });
    setQuizCompleted(false);
  };

  // Determine dominant dosha
  const getDominantDosha = () => {
    const { vata, pitta, kapha } = scores;
    if (vata >= pitta && vata >= kapha) return 'Vata';
    if (pitta >= vata && pitta >= kapha) return 'Pitta';
    return 'Kapha';
  };

  const dominant = getDominantDosha();

  const doshaProfiles = {
    Vata: {
      element: 'Air & Ether (Vayu & Akasha)',
      icon: Wind,
      color: 'bg-cyan-50 border-cyan-200 text-cyan-900',
      badgeColor: 'bg-cyan-600 text-white',
      accentColor: 'text-cyan-600',
      description: 'Vata governs movement, creativity, and nervous energy. When balanced, you are vivacious, creative, and enthusiastic.',
      recommendations: [
        'Warm, grounding, cooked foods with healthy fats (ghee, sesame oil)',
        'Soothing adaptogens like Ashwagandha and Shatavari',
        'Abhyanga self-massage with warm sesame oil before warm baths',
        'Regular sleep bedtime routine by 10:00 PM'
      ],
      productIds: [1, 3, 9] // Ashwagandha, Tulsi, Golden Tea
    },
    Pitta: {
      element: 'Fire & Water (Agni & Jala)',
      icon: Flame,
      color: 'bg-amber-50 border-amber-200 text-amber-900',
      badgeColor: 'bg-amber-600 text-white',
      accentColor: 'text-amber-600',
      description: 'Pitta governs digestion, metabolism, and intellect. When balanced, you are focused, articulate, brave, and radiant.',
      recommendations: [
        'Cooling, sweet, and bitter herbs & foods (coconut, cilantro, cucumber)',
        'Soothe excess heat with Kumkumadi Saffron Oil & Brahmi',
        'Avoid intense sun and spicy, oily, or fried foods',
        'Practice calming Pranayama (Sheetali / breath of cooling)'
      ],
      productIds: [5, 6, 10] // Saffron Oil, Brahmi, Jatashansi Oil
    },
    Kapha: {
      element: 'Earth & Water (Prithvi & Jala)',
      icon: Mountain,
      color: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      badgeColor: 'bg-emerald-600 text-white',
      accentColor: 'text-emerald-600',
      description: 'Kapha governs structure, lubrication, and stability. When balanced, you are loving, grounded, calm, and resilient.',
      recommendations: [
        'Pungent, warming, light foods with invigorating spices (Turmeric, Ginger)',
        'Vigorous morning exercise and dry brushing (Garshana)',
        'Pungent detox herbs like Turmeric Curcumin & Organic Neem',
        'Avoid heavy dairy, cold beverages, and sleeping during the daytime'
      ],
      productIds: [2, 4, 12] // Turmeric, Triphala, Neem
    }
  };

  const currentProfile = doshaProfiles[dominant as keyof typeof doshaProfiles];

  const recommendedProducts = allProducts.filter((p) => currentProfile.productIds.includes(p.id));

  return (
    <section id="dosha-quiz" className="py-24 bg-gradient-to-b from-cream via-earth-50 to-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-primary font-medium text-xs uppercase tracking-wider bg-white px-4 py-1.5 rounded-full shadow-xs border border-primary/20 mb-3">
            <Sparkles className="w-4 h-4 text-accent" />
            Interactive Mind-Body Assessment
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Discover Your Unique Dosha Constitution
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-sm sm:text-base">
            In Ayurveda, your Prakriti (mind-body type) is defined by the three fundamental forces: Vata, Pitta, and Kapha. Take this 1-minute assessment to unlock personalized wellness recommendations.
          </p>
        </div>

        {!quizCompleted ? (
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-card border border-earth-100 max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="flex items-center justify-between text-xs font-semibold text-text-muted mb-4">
              <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <span className="text-primary">{Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}% Complete</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-8">
              <div
                className="h-full bg-primary transition-all duration-300 rounded-full"
                style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            <h3 className="font-serif text-2xl text-text-primary mb-6 leading-snug">
              {quizQuestions[currentQuestion].question}
            </h3>

            <div className="space-y-4 mb-8">
              {quizQuestions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(option.dosha)}
                  className="w-full text-left p-5 rounded-2xl border-2 border-gray-100 hover:border-primary hover:bg-primary/5 transition-all duration-200 flex items-start gap-4 group"
                >
                  <div className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-primary flex items-center justify-center text-xs font-bold text-text-muted group-hover:text-primary transition-colors flex-shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                    {option.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Quiz Results View */
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-card border border-earth-100 max-w-4xl mx-auto animate-fade-in">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-gray-100 mb-8">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${currentProfile.badgeColor} shadow-md`}>
                  <currentProfile.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-text-muted">Your Dominant Prakriti</span>
                  <h3 className="font-serif text-3xl text-text-primary">{dominant} Dominant</h3>
                  <p className="text-xs font-medium text-primary mt-0.5">{currentProfile.element}</p>
                </div>
              </div>

              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 text-xs font-semibold text-text-muted hover:text-primary border border-gray-200 hover:border-primary px-4 py-2 rounded-full transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Assessment
              </button>
            </div>

            <p className="text-base text-text-secondary mb-8 leading-relaxed">
              {currentProfile.description}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {/* Recommendations Box */}
              <div className="bg-cream/80 p-6 rounded-2xl border border-earth-100">
                <h4 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-primary" /> Key Lifestyle & Diet Tips
                </h4>
                <ul className="space-y-3">
                  {currentProfile.recommendations.map((tip, idx) => (
                    <li key={idx} className="text-xs text-text-secondary flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Products */}
              <div>
                <h4 className="font-serif text-lg text-text-primary mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" /> Tailored Formulations for You
                </h4>
                <div className="space-y-3">
                  {recommendedProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setQuickViewProduct(p)}
                      className="p-3 bg-white border border-gray-100 hover:border-primary rounded-xl flex items-center gap-3 cursor-pointer group shadow-xs hover:shadow-sm transition-all"
                    >
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover bg-cream" />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-text-primary group-hover:text-primary transition-colors truncate">
                          {p.name}
                        </h5>
                        <p className="text-[11px] text-text-muted truncate">{p.shortDesc}</p>
                      </div>
                      <span className="text-xs font-bold text-primary">${p.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
