import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategorySection from '@/components/CategorySection';
import BenefitsSection from '@/components/BenefitsSection';
import DealsSection from '@/components/DealsSection';
import ProductsSection from '@/components/ProductsSection';
import DoshaQuizSection from '@/components/DoshaQuizSection';
import DinacharyaSection from '@/components/DinacharyaSection';
import IngredientsSection from '@/components/IngredientsSection';
import ProductShowcase from '@/components/ProductShowcase';
import HealthGoalsSection from '@/components/HealthGoalsSection';
import SustainableSection from '@/components/SustainableSection';
import EcoPackagingSection from '@/components/EcoPackagingSection';
import VideoSection from '@/components/VideoSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import BlogSection from '@/components/BlogSection';
import InstagramSection from '@/components/InstagramSection';
import Footer from '@/components/Footer';
import LeafDivider from '@/components/LeafDivider';
import ScrollReveal from '@/components/ScrollReveal';
import QuickViewModal from '@/components/QuickViewModal';
import CartDrawer from '@/components/CartDrawer';
import SearchModal from '@/components/SearchModal';
import WishlistDrawer from '@/components/WishlistDrawer';
import { CartProvider } from '@/context/CartContext';

export default function Index() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white text-text-primary selection:bg-primary selection:text-white">
        <Header />
        <HeroSection />

        <ScrollReveal>
          <CategorySection />
        </ScrollReveal>

        <LeafDivider />

        <ScrollReveal>
          <BenefitsSection />
        </ScrollReveal>

        <ScrollReveal>
          <ProductsSection />
        </ScrollReveal>

        <ScrollReveal>
          <DoshaQuizSection />
        </ScrollReveal>

        <ScrollReveal>
          <DealsSection />
        </ScrollReveal>

        <ScrollReveal>
          <DinacharyaSection />
        </ScrollReveal>

        <ScrollReveal>
          <IngredientsSection />
        </ScrollReveal>

        <ScrollReveal>
          <ProductShowcase />
        </ScrollReveal>

        <ScrollReveal>
          <HealthGoalsSection />
        </ScrollReveal>

        <ScrollReveal>
          <SustainableSection />
        </ScrollReveal>

        <ScrollReveal>
          <EcoPackagingSection />
        </ScrollReveal>

        <ScrollReveal>
          <VideoSection />
        </ScrollReveal>

        <ScrollReveal>
          <TestimonialsSection />
        </ScrollReveal>

        <ScrollReveal>
          <BlogSection />
        </ScrollReveal>

        <ScrollReveal>
          <InstagramSection />
        </ScrollReveal>

        <Footer />

        {/* Interactive Drawers & Modals */}
        <QuickViewModal />
        <CartDrawer />
        <SearchModal />
        <WishlistDrawer />
      </div>
    </CartProvider>
  );
}
