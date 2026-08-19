import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'California, USA',
    rating: 5,
    text: "Aumveda's Ashwagandha has completely transformed my sleep quality. I wake up feeling refreshed and energized. The quality is unmatched!",
    product: 'Ashwagandha Root Powder',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    name: 'Michael Chen',
    location: 'Toronto, Canada',
    rating: 5,
    text: "As someone who was skeptical about Ayurveda, I'm now a complete convert. The turmeric supplements have helped tremendously with my joint health.",
    product: 'Turmeric Capsules',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    name: 'Eleanor Grace',
    location: 'London, UK',
    rating: 5,
    text: "I've been using their products for over a year now. The consistency in quality and the noticeable health benefits keep me coming back.",
    product: 'Wellness Kit',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-48 h-48 bg-accent/10 rounded-full translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-4">
            Loved by Thousands
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Real stories from our community of wellness seekers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-8 shadow-soft hover:shadow-card transition-shadow relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute -top-4 right-8 w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Quote className="w-5 h-5 text-white fill-white" />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-text-secondary mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-6">
                {testimonial.product}
              </span>

              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-text-primary">{testimonial.name}</p>
                  <p className="text-sm text-text-muted">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
