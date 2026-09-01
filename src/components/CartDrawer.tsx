import { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateQuantity,
    removeFromCart,
    totalPrice,
    totalItems,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    discountAmount
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const freeShippingThreshold = 75;
  const progressPercent = Math.min(100, (totalPrice / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - totalPrice);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponInput('');
    } else {
      setCouponError('Invalid code. Try VEDA15 or DOSHA20');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          {/* Cart Header */}
          <div className="p-6 bg-cream border-b border-earth-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl text-text-primary">Your Wellness Bag</h2>
                <p className="text-xs text-text-muted">{totalItems} {totalItems === 1 ? 'item' : 'items'} selected</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-text-muted hover:text-text-primary rounded-full hover:bg-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-primary/5 p-4 border-b border-primary/10">
            <div className="flex items-center justify-between text-xs font-medium text-text-primary mb-1.5">
              <span className="flex items-center gap-1.5 text-primary">
                <Truck className="w-4 h-4" />
                {remainingForFreeShipping > 0
                  ? `Add $${remainingForFreeShipping.toFixed(2)} more for FREE Ayurvedic Shipping`
                  : '🎉 You unlocked FREE Express Shipping!'}
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart List */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-gray-100">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-20 h-20 rounded-full bg-cream flex items-center justify-center mb-4 text-text-muted">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-xl text-text-primary mb-2">Your Bag is Empty</h3>
                <p className="text-sm text-text-muted mb-6">Explore our pure Ayurvedic herbs and daily remedies to begin your wellness journey.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-3 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition-colors"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              cart.map(({ product, quantity }) => (
                <div key={product.id} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-2xl bg-cream border border-gray-100"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-medium text-text-primary text-sm line-clamp-1">{product.name}</h4>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-text-muted hover:text-destructive transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-md mt-1">
                        {product.dosha}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 bg-white">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="text-text-muted hover:text-text-primary"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-text-primary w-4 text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="text-text-muted hover:text-text-primary"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-primary">${(product.price * quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-6 bg-cream border-t border-earth-100">
              {/* Coupon Form */}
              <div className="mb-4">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-emerald-50 text-emerald-800 p-2.5 rounded-xl border border-emerald-200 text-xs font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-emerald-600" />
                      Applied: {appliedCoupon}
                    </span>
                    <button onClick={removeCoupon} className="text-emerald-700 hover:underline text-xs">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Promo Code (e.g. VEDA15)"
                      className="flex-1 px-3 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-primary uppercase font-mono"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary-dark transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-[11px] text-destructive mt-1">{couponError}</p>}
              </div>

              <div className="space-y-2 mb-4">
                {discountAmount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-text-muted">
                  <span>Estimated Shipping</span>
                  <span className="font-medium text-text-primary">
                    {totalPrice >= freeShippingThreshold ? <span className="text-primary font-bold">FREE</span> : '$5.99'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-text-primary pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-primary text-lg">${(totalPrice + (totalPrice >= freeShippingThreshold ? 0 : 5.99)).toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => alert(`Order placed successfully! Total: $${(totalPrice + (totalPrice >= freeShippingThreshold ? 0 : 5.99)).toFixed(2)}`)}
                className="w-full bg-primary text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-text-muted">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>100% Organic • 30-Day Money-Back Guarantee</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
