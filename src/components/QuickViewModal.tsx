import { useState } from 'react';
import { X, Star, ShoppingBag, CheckCircle, Sparkles, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!quickViewProduct) return null;

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div
        className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-white transition-all shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image & Badges */}
          <div className="relative bg-cream p-8 flex items-center justify-center min-h-[350px]">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full max-h-[380px] object-cover rounded-2xl shadow-card"
            />
            {quickViewProduct.tag && (
              <span className="absolute top-6 left-6 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                {quickViewProduct.tag}
              </span>
            )}
            <span className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
              <Leaf className="w-3.5 h-3.5" />
              {quickViewProduct.dosha} Balancing
            </span>
          </div>

          {/* Details */}
          <div className="p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1 text-sm font-bold text-text-primary">{quickViewProduct.rating}</span>
                </div>
                <span className="text-xs text-text-muted">({quickViewProduct.reviews} customer reviews)</span>
                <span className="text-xs text-primary font-semibold ml-auto bg-primary/10 px-2.5 py-0.5 rounded-md">
                  {quickViewProduct.category}
                </span>
              </div>

              <h2 className="font-serif text-2xl md:text-3xl text-text-primary mb-1">
                {quickViewProduct.name}
              </h2>
              {quickViewProduct.sanskritName && (
                <p className="text-xs italic text-primary mb-4 font-serif">
                  Botanic / Sanskrit: {quickViewProduct.sanskritName}
                </p>
              )}

              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold text-primary">${quickViewProduct.price}</span>
                {quickViewProduct.originalPrice && (
                  <span className="text-lg text-text-muted line-through">${quickViewProduct.originalPrice}</span>
                )}
              </div>

              <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Key Benefits */}
              {quickViewProduct.benefits && (
                <div className="mb-6 bg-cream/70 p-4 rounded-2xl border border-earth-100">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-text-primary mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-primary" /> Key Health Benefits
                  </h4>
                  <ul className="space-y-1.5">
                    {quickViewProduct.benefits.map((b, i) => (
                      <li key={i} className="text-xs text-text-secondary flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ingredients & Directions */}
              <div className="space-y-3 mb-6">
                <div>
                  <h5 className="text-xs font-semibold text-text-primary">Key Ingredients:</h5>
                  <p className="text-xs text-text-muted">{quickViewProduct.ingredients.join(', ')}</p>
                </div>
                <div>
                  <h5 className="text-xs font-semibold text-text-primary">Suggested Use:</h5>
                  <p className="text-xs text-text-muted">{quickViewProduct.usage}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-full bg-cream px-4 py-2 w-full sm:w-auto justify-between">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-text-muted hover:text-text-primary px-2 font-bold"
                >
                  -
                </button>
                <span className="text-sm font-bold px-4">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-text-muted hover:text-text-primary px-2 font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full flex-1 bg-primary text-white py-3.5 px-6 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition-all shadow-md"
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" /> Added to Wellness Bag!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> Add to Cart — ${(quickViewProduct.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
