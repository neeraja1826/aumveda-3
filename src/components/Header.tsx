import { useState, useEffect } from 'react';
import { Leaf, ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const {
    setIsCartOpen,
    totalItems,
    setIsSearchOpen,
    setIsWishlistOpen,
    wishlist
  } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Shop Formulations', href: '#shop' },
    { label: 'Dosha Assessment', href: '#dosha-quiz' },
    { label: 'Daily Schedule', href: '#dinacharya' },
    { label: 'Botanicals', href: '#ingredients' },
    { label: 'Wisdom Blog', href: '#blog' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft py-3'
          : 'bg-gradient-to-b from-black/60 via-black/20 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors backdrop-blur-xs">
            <Leaf className="w-5 h-5 text-primary" />
          </div>
          <span className={`font-serif text-2xl font-semibold tracking-wide transition-colors ${
            isScrolled ? 'text-text-primary' : 'text-white'
          }`}>
            Aumveda
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors hover:text-primary relative group py-1 ${
                isScrolled ? 'text-text-primary' : 'text-white'
              }`}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Search Trigger */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className={`p-2.5 rounded-full hover:bg-white/20 transition-colors ${
              isScrolled ? 'text-text-primary hover:bg-primary/10' : 'text-white'
            }`}
            title="Search Formulations"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Trigger */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            className={`relative p-2.5 rounded-full hover:bg-white/20 transition-colors hidden sm:block ${
              isScrolled ? 'text-text-primary hover:bg-primary/10' : 'text-white'
            }`}
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Bag Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 rounded-full bg-primary text-white hover:bg-primary-dark transition-all duration-300 shadow-md hover:scale-105"
            title="Open Wellness Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-xs animate-bounce">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden p-2 rounded-full hover:bg-white/20 transition-colors ${
              isScrolled ? 'text-text-primary' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-md shadow-xl py-6 border-b border-gray-100 animate-fade-in">
          <nav className="flex flex-col gap-2 px-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-text-primary font-medium text-sm py-3 px-4 rounded-xl hover:bg-primary/10 hover:text-primary transition-colors flex items-center justify-between"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>{item.label}</span>
                <Leaf className="w-4 h-4 text-primary/50" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
