import { ArrowRight, Clock, User } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'The Complete Guide to Ayurvedic Morning Routines',
    excerpt: 'Discover the ancient practice of Dinacharya and transform your mornings for optimal health.',
    author: 'Dr. Priya Sharma',
    readTime: '8 min read',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: "Understanding Your Dosha: A Beginner's Guide",
    excerpt: 'Learn about Vata, Pitta, and Kapha and how they influence your unique constitution.',
    author: 'Maya Patel',
    readTime: '6 min read',
    category: 'Ayurveda 101',
    image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Sustainable Herb Farming: Our Commitment',
    excerpt: 'Take a behind-the-scenes look at our organic farming practices and sustainability initiatives.',
    author: 'Raj Kumar',
    readTime: '5 min read',
    category: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb2260f?w=600&auto=format&fit=crop&q=80',
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Health Blog
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-text-primary">
              Wellness Wisdom
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View All Articles
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-cream rounded-3xl overflow-hidden hover:shadow-card transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-white text-primary text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl text-text-primary mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-muted text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-4 text-xs text-text-muted">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
