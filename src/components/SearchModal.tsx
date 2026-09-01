import { useState } from 'react';
import { Search, X, ShoppingBag, Eye, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { allProducts } from './ProductsSection';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, setQuickViewProduct, addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');

  if (!isSearchOpen) return null;

  const results = allProducts.filter((product) => {
    if (!searchTerm.trim()) return true;
    const query = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(query) ||
      (product.sanskritName && product.sanskritName.toLowerCase().includes(query)) ||
      product.category.toLowerCase().includes(query) ||
      product.dosha.toLowerCase().includes(query) ||
      product.shortDesc.toLowerCase().includes(query) ||
      product.benefits.some((b) => b.toLowerCase().includes(query))
    );
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 pt-16">
      <div
        className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-fade-in border border-earth-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="p-6 bg-cream border-b border-earth-100 flex items-center gap-4">
          <Search className="w-6 h-6 text-primary flex-shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search herbs, doshas, formulations (e.g. Ashwagandha, Stress, Pitta)..."
            className="w-full bg-transparent text-lg text-text-primary placeholder:text-text-muted focus:outline-none font-medium"
            autoFocus
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-text-muted hover:text-text-primary text-xs bg-gray-200 px-2 py-1 rounded-md"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 text-text-muted hover:text-text-primary rounded-full hover:bg-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Filter Tags */}
        <div className="px-6 py-3 bg-white border-b border-gray-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-2">Popular Searches:</span>
          {['Ashwagandha', 'Turmeric', 'Triphala', 'Vata', 'Pitta', 'Skincare', 'Sleep'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="text-xs bg-cream hover:bg-primary hover:text-white text-text-secondary px-3 py-1 rounded-full transition-colors border border-earth-100"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-4 divide-y divide-gray-100">
          {results.length === 0 ? (
            <div className="text-center py-12">
              <Leaf className="w-12 h-12 text-primary/30 mx-auto mb-3" />
              <p className="font-serif text-lg text-text-primary">No formulations found for "{searchTerm}"</p>
              <p className="text-xs text-text-muted mt-1">Try searching for terms like "Adaptogens", "Digestion", or "Saffron".</p>
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                className="pt-4 first:pt-0 flex items-center justify-between gap-4 group hover:bg-cream/50 p-2 rounded-2xl transition-colors"
              >
                <div
                  className="flex items-center gap-4 flex-1 cursor-pointer"
                  onClick={() => {
                    setQuickViewProduct(product);
                    setIsSearchOpen(false);
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-xl bg-cream border border-gray-100"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif text-base text-text-primary group-hover:text-primary transition-colors font-semibold">
                        {product.name}
                      </h4>
                      <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-md">
                        {product.dosha}
                      </span>
                    </div>
                    {product.sanskritName && (
                      <p className="text-[11px] italic text-primary/80">({product.sanskritName})</p>
                    )}
                    <p className="text-xs text-text-muted line-clamp-1 mt-0.5">{product.shortDesc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-primary">${product.price}</span>
                  <button
                    onClick={() => {
                      setQuickViewProduct(product);
                      setIsSearchOpen(false);
                    }}
                    className="p-2 bg-cream text-text-primary hover:bg-primary/10 hover:text-primary rounded-full transition-colors"
                    title="Quick View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      addToCart(product, 1);
                      setIsSearchOpen(false);
                    }}
                    className="p-2 bg-primary text-white hover:bg-primary-dark rounded-full transition-colors shadow-xs"
                    title="Add to Bag"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
