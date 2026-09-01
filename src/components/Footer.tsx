import { useState } from 'react';
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowRight, CheckCircle2 } from 'lucide-react';

const footerLinks = {
  shop: ['All Products', 'Herbs & Powders', 'Supplements', 'Essential Oils', 'Skincare', 'Gift Sets'],
  company: ['About Us', 'Our Story', 'Sustainability', 'Careers', 'Press', 'Partners'],
  support: ['Contact Us', 'FAQs', 'Shipping Info', 'Returns', 'Track Order', 'Wholesale'],
  learn: ['Blog', 'Ayurveda 101', 'Ingredient Guide', 'Recipes', 'Dosha Quiz', 'Wellness Tips'],
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-text-primary text-white">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-serif text-3xl md:text-4xl mb-3">
                Join the Wellness Journey
              </h3>
              <p className="text-white/60">
                Get exclusive offers, wellness tips, and be the first to know about new products.
              </p>
            </div>

            {subscribed ? (
              <div className="bg-emerald-900/50 border border-emerald-500/40 p-4 rounded-2xl flex items-center gap-3 animate-fade-in">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-white">Welcome to AumVeda Circle!</h4>
                  <p className="text-xs text-white/80">Use promo code <span className="font-mono font-bold text-amber-300">VEDA15</span> in your bag for 15% off!</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-primary text-sm"
                  required
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full font-medium transition-colors text-sm shadow-md"
                >
                  Subscribe
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          <div className="col-span-2">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-2xl font-semibold">Aumveda</span>
            </a>
            <p className="text-white/60 mb-6 max-w-xs text-sm">
              Bringing the ancient wisdom of Ayurveda to modern wellness through authentic, sustainable products.
            </p>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                hello@aumveda.com
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +1 (888) 123-4567
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-sm">Shop</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              {footerLinks.shop.map((link) => (
                <li key={link}>
                  <a href="#shop" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-sm">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-sm">Support</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-sm">Learn</h4>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              {footerLinks.learn.map((link) => (
                <li key={link}>
                  <a href="#blog" className="hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © 2026 Aumveda Wellness. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
