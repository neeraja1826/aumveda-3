import { useState, useEffect } from 'react';
import { Leaf, ShoppingBag, Search, Menu, X, User, Heart } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Leaf className="w-5 h-5 text-primary" />
          </div>
          <span className={`font-serif text-2xl font-semibold transition-colors ${
            isScrolled ? 'text-text-primary' : 'text-white'
          }`}>
            Aumveda
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {['Shop', 'Ingredients', 'About', 'Blog', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-medium transition-colors hover:text-primary relative group ${
                isScrolled ? 'text-text-primary' : 'text-white'
              }`}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className={`p-2 rounded-full hover:bg-primary/10 transition-colors ${
            isScrolled ? 'text-text-primary' : 'text-white'
          }`}>
            <Search className="w-5 h-5" />
          </button>
          <button className={`p-2 rounded-full hover:bg-primary/10 transition-colors hidden sm:block ${
            isScrolled ? 'text-text-primary' : 'text-white'
          }`}>
            <Heart className="w-5 h-5" />
          </button>
          <button className={`p-2 rounded-full hover:bg-primary/10 transition-colors hidden sm:block ${
            isScrolled ? 'text-text-primary' : 'text-white'
          }`}>
            <User className="w-5 h-5" />
          </button>
          <button className="relative p-2 rounded-full bg-primary text-white hover:bg-primary-dark transition-colors">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-xs font-bold rounded-full flex items-center justify-center text-accent-foreground">
              3
            </span>
          </button>
          <button
            className={`lg:hidden p-2 rounded-full hover:bg-primary/10 transition-colors ${
              isScrolled ? 'text-text-primary' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg py-4">
          <nav className="flex flex-col gap-2 px-6">
            {['Shop', 'Ingredients', 'About', 'Blog', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-text-primary font-medium py-3 px-4 rounded-lg hover:bg-primary/10 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
