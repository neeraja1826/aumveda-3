import { Clock, ArrowRight, Tag } from 'lucide-react';

const deals = [
  {
    title: 'Immunity Booster Pack',
    originalPrice: 89.99,
    salePrice: 59.99,
    discount: '33% OFF',
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=600&auto=format&fit=crop&q=80',
    endTime: '23:59:59',
  },
  {
    title: 'Herbal Tea Collection',
    originalPrice: 49.99,
    salePrice: 34.99,
    discount: '30% OFF',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=600&auto=format&fit=crop&q=80',
    endTime: '23:59:59',
  },
];

export default function DealsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-moss/5 to-accent/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-primary font-medium text-sm uppercase tracking-wider mb-3">
              <Tag className="w-4 h-4" />
              Today's Deals
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-text-primary">
              Limited Time Offers
            </h2>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <Clock className="w-5 h-5 text-destructive" />
            <span>Ends in <strong className="text-destructive">23:59:59</strong></span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {deals.map((deal) => (
            <div
              key={deal.title}
              className="group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-float transition-all duration-500 flex flex-col md:flex-row"
            >
              <div className="relative md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-destructive text-white text-sm font-bold px-3 py-1 rounded-full">
                  {deal.discount}
                </span>
              </div>

              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <h3 className="font-serif text-2xl text-text-primary mb-4">{deal.title}</h3>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold text-primary">${deal.salePrice}</span>
                  <span className="text-lg text-text-muted line-through">${deal.originalPrice}</span>
                </div>
                <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-medium transition-all">
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
