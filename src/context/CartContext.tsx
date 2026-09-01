import React, { createContext, useContext, useState } from 'react';
import { Product, CartItem } from '../types/ayurveda';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalItems: number;
  totalPrice: number;
  discountAmount: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  // Search Modal
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Quick View Product
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Category & Goal Filter Bridge
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (category: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: {
        id: 1,
        name: 'Ashwagandha Root Powder',
        sanskritName: 'Withania Somnifera',
        category: 'Adaptogens',
        price: 24.99,
        originalPrice: 29.99,
        rating: 4.9,
        reviews: 856,
        tag: 'Best Seller',
        image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=600&auto=format&fit=crop&q=80',
        dosha: 'Tridoshic',
        shortDesc: 'Pure organic Ashwagandha root powder to reduce stress and boost vitality.',
        description: 'Harvested from certified organic farms in Rajasthan, our Ashwagandha root is cold-milled to retain maximum potency. It calms the nervous system, supports healthy cortisol levels, and boosts endurance.',
        benefits: ['Reduces stress & anxiety', 'Enhances physical stamina', 'Promotes restful sleep'],
        ingredients: ['100% Pure Organic Ashwagandha Root Powder (Withania Somnifera)'],
        usage: 'Mix 1/2 tsp (3g) in warm milk, water, or smoothy before bedtime.'
      },
      quantity: 1
    }
  ]);

  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: number) => {
    return wishlist.some((p) => p.id === productId);
  };

  const applyCoupon = (code: string): boolean => {
    const formatted = code.trim().toUpperCase();
    if (formatted === 'VEDA15') {
      setAppliedCoupon('VEDA15 (15% OFF)');
      setDiscountPercent(0.15);
      return true;
    } else if (formatted === 'DOSHA20') {
      setAppliedCoupon('DOSHA20 (20% OFF)');
      setDiscountPercent(0.20);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscountPercent(0);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const rawTotalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = rawTotalPrice * discountPercent;
  const totalPrice = Math.max(0, rawTotalPrice - discountAmount);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalItems,
        totalPrice,
        discountAmount,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        isInWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickViewProduct,
        setQuickViewProduct,
        selectedCategoryFilter,
        setSelectedCategoryFilter,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
