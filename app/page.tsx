import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import ProductShowcase from '@/components/ProductShowcase';
import FocoModelSection from '@/components/FocoModelSection';
import DistrictStockPointSection from '@/components/DistrictStockPointSection';
import RoiCalculator from '@/components/RoiCalculator';
import LandSecuritySection from '@/components/LandSecuritySection';
import Footer from '@/components/Footer';
import StickyMobileDock from '@/components/StickyMobileDock';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-ivory-100">
      {/* Global Bilingual Header */}
      <Navbar />

      {/* SECTION 1: PREMIUM TWO-SLIDE HERO CAROUSEL */}
      <HeroCarousel />

      {/* SECTION 2: PRODUCTS SHOWCASE (2 rows preview + View More) */}
      <div id="products">
        <ProductShowcase maxItems={8} />
      </div>

      {/* SECTION 3: ABOUT FRANCHISE (FOCO, District Hub, ROI Calculator, Land Security) */}
      <div id="franchise">
        <FocoModelSection />
        <DistrictStockPointSection />
        <RoiCalculator />
        <LandSecuritySection />
      </div>

      {/* Global Footer */}
      <Footer />

      {/* Mobile Sticky Action Dock */}
      <StickyMobileDock />
    </main>
  );
}
