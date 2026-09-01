import { useState } from 'react';
import { Clock, User, X, BookOpen, Calendar } from 'lucide-react';
import { BlogPost } from '../types/ayurveda';

const posts: BlogPost[] = [
  {
    id: 1,
    title: 'The Complete Guide to Ayurvedic Morning Routines (Dinacharya)',
    excerpt: 'Discover how practicing ancient morning rituals balances your doshas and awakens vital Ojas.',
    content: [
      'Dinacharya is the Ayurvedic practice of orchestrating daily activities in harmony with nature’s biological cycles.',
      'Waking up during Brahma Muhurta (approximately 1.5 hours before sunrise) fills the body with subtle sattvic energy. The air is quiet, pure, and free of daytime vibration.',
      'The morning sequence begins with oral hygiene: scraping the tongue with a pure copper scraper to remove overnight Ama (toxins), followed by oil pulling with sesame oil to strengthen teeth and oral mucosa.',
      'Before bathing, perform Abhyanga—massaging warm organic sesame oil into skin toward the heart. This calms Vata dosha, lubricates joints, and rejuvenates skin tissue.'
    ],
    author: 'Dr. Priya Sharma',
    authorRole: 'BAMS Ayurvedic Physician',
    readTime: '8 min read',
    category: 'Daily Lifestyle',
    publishedDate: 'August 24, 2026',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: "Understanding Your Dosha: Vata, Pitta, and Kapha Demystified",
    excerpt: 'Learn how the five elements combine into your unique biological constitutional fingerprint.',
    content: [
      'Ayurveda teaches that everything in the universe is composed of five elements: Ether, Air, Fire, Water, and Earth. In the human body, these combine into three primary constitutional principles called Doshas.',
      'Vata (Ether + Air) governs all physical and mental movement, nervous impulses, and circulation. Vata individuals are creative and quick, but prone to dry skin, anxiety, and coldness when imbalanced.',
      'Pitta (Fire + Water) governs digestion, metabolic transformation, body temperature, and intelligence. Pitta types excel with sharp minds and athletic drive, but can experience acid reflux, skin heat, and irritability when overheated.',
      'Kapha (Earth + Water) provides structural integrity, lubrication, stamina, and emotional stability. Balanced Kaphas are calm, compassionate, and robust, but may suffer from lethargy or congestion when heavy.'
    ],
    author: 'Maya Patel',
    authorRole: 'Senior Ayurvedic Health Counselor',
    readTime: '6 min read',
    category: 'Ayurveda 101',
    publishedDate: 'August 18, 2026',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Seasonal Ritucharya: Adapting Diet & Herbs for Autumn & Winter',
    excerpt: 'Aligning your nourishment with changing weather to prevent seasonal colds and joint stiffness.',
    content: [
      'As seasons change, the environmental elements shift, directly impacting the balance of our internal doshas.',
      'During Autumn and early Winter (Sharad & Hemanta Ritu), Vata dosha naturally increases due to cool, dry, windy weather. To counter this dry lightness, we shift our diet toward warm, cooked, grounding soups, root vegetables, and healthy fats like Ghee.',
      'Sixty percent of seasonal sickness can be prevented simply by avoiding cold carbonated drinks and ice water during Vata season. Instead, drink warm ginger tea and spiced golden turmeric milk in the evening.'
    ],
    author: 'Raj Kumar',
    authorRole: 'Master Herbalist & Ethnobotanist',
    readTime: '7 min read',
    category: 'Seasonal Wellness',
    publishedDate: 'August 12, 2026',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb2260f?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'Agni & The Science of Ayurvedic Digestive Fire',
    excerpt: 'Why your digestive fire is the root of all immunity, energy, and radiant vitality.',
    content: [
      'In Ayurvedic medicine, Agni (the metabolic fire) is considered the single most important factor determining health or disease.',
      'When Agni is strong (Sama Agni), food is completely digested, absorbed, and transformed into healthy tissues (Dhatus) and pure Ojas (vital immunity).',
      'When Agni is weak or erratic, undigested food ferments in the gastrointestinal tract, producing a sticky toxic byproduct called Ama. Over time, Ama travels through the circulatory channels and lodges in vulnerable organs, causing chronic inflammation.',
      'Herbs like Triphala, Ginger, and Pippali reignite sluggish digestive fire without overheating Pitta.'
    ],
    author: 'Dr. Ananya Roy',
    authorRole: 'Ayurvedic Gastroenterologist',
    readTime: '9 min read',
    category: 'Nutrition & Gut',
    publishedDate: 'August 05, 2026',
    image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    title: 'The Secrets of Rasayana: Rejuvenation for Cellular Longevity',
    excerpt: 'How adaptogenic herbs like Ashwagandha and Shilajit protect telomeres and cellular energy.',
    content: [
      'Rasayana is one of the eight major branches of Ashtanga Ayurveda, focused specifically on anti-aging, longevity, and immunity fortification.',
      'The word Rasayana translates to "the path of essence." Rasayana herbs work at the deepest tissue layers to prevent premature cellular degeneration, rebuild vitality, and restore memory.',
      'Modern scientific studies now confirm that classical Rasayana herbs like Ashwagandha (Withania Somnifera) and Himalayan Shilajit contain high concentrations of anti-inflammatory antioxidants and fulvic acids that protect mitochondrial DNA from oxidative stress.'
    ],
    author: 'Dr. Priya Sharma',
    authorRole: 'BAMS Ayurvedic Physician',
    readTime: '10 min read',
    category: 'Longevity Science',
    publishedDate: 'July 29, 2026',
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 6,
    title: 'Ayurvedic Skincare: Radiant Glow from Inner Purity',
    excerpt: 'Ditch harsh chemicals for saffron oils, neem leaf masks, and herbal face steam.',
    content: [
      'Ayurveda views skin not merely as an outer layer, but as a direct mirror reflecting internal liver health and blood purity.',
      'True radiant skin (Kanti) cannot be achieved through synthetic chemical topicals alone. Topical skincare must be complemented by blood-purifying botanicals like Neem and Turmeric.',
      'Applying herbs such as Kashmiri Saffron (Kumkumadi) infused in cold-pressed oils nourishes the skin barrier, reduces hyperpigmentation, and promotes natural collagen synthesis.'
    ],
    author: 'Maya Patel',
    authorRole: 'Ayurvedic Cosmetologist',
    readTime: '6 min read',
    category: 'Beauty Rituals',
    publishedDate: 'July 20, 2026',
    image: 'https://images.unsplash.com/photo-1608248597349-4349027b77b4?w=600&auto=format&fit=crop&q=80',
  }
];

export default function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <span className="inline-block text-primary font-medium text-xs uppercase tracking-wider mb-3 bg-primary/10 px-4 py-1 rounded-full">
              Wellness Wisdom & Articles
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-text-primary">
              Ayurvedic Knowledge Center
            </h2>
          </div>
          <p className="text-text-secondary max-w-md text-sm">
            Insights, research, and timeless wisdom written by certified Ayurvedic doctors and master herbalists.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setActiveArticle(post)}
              className="group bg-cream rounded-3xl overflow-hidden shadow-soft hover:shadow-float transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between border border-transparent hover:border-primary/20"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-xl text-text-primary mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-text-muted text-xs mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-earth-100 flex items-center justify-between text-xs text-text-muted">
                <span className="flex items-center gap-1 font-medium">
                  <User className="w-3.5 h-3.5 text-primary" />
                  {post.author}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Article Reading Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative my-8 animate-fade-in max-h-[90vh] flex flex-col">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-white shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80 overflow-hidden flex-shrink-0">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6 sm:p-8">
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-accent bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs mb-2 inline-block">
                    {activeArticle.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">{activeArticle.title}</h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100 text-xs text-text-muted">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">
                    {activeArticle.author[0]}
                  </div>
                  <div>
                    <span className="font-semibold text-text-primary block">{activeArticle.author}</span>
                    <span className="text-[11px] text-text-muted">{activeArticle.authorRole}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeArticle.publishedDate}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-primary">
                    <Clock className="w-3.5 h-3.5" />
                    {activeArticle.readTime}
                  </span>
                </div>
              </div>

              <div className="prose prose-emerald max-w-none text-text-secondary text-sm sm:text-base leading-relaxed space-y-4">
                {activeArticle.content.map((paragraph: string, index: number) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-text-muted flex items-center gap-1">
                  <BookOpen className="w-4 h-4 text-primary" /> Published by AumVeda Health Research Division
                </span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-6 py-2.5 bg-primary text-white text-xs font-semibold rounded-full hover:bg-primary-dark transition-colors"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
