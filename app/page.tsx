import Navbar        from "@/components/Navbar";
import HeroSection   from "@/components/HeroSection";
import StatsBar      from "@/components/StatsBar";
import ProductsSection from "@/components/ProductsSection";
import AboutTeamSection from "@/components/AboutTeamSection";
import { ContactSection, Footer } from "@/components/ContactFooter";

export const metadata = {
  title:       "S N Timber Stores — Crafted from Nature",
  description: "Premium sustainably sourced hardwoods, bespoke joinery, and handcrafted furniture since 1987.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <ProductsSection />
        <AboutTeamSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
