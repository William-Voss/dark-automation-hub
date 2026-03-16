import { WhatsAppFormProvider } from "@/contexts/WhatsAppFormContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemsSection from "@/components/ProblemsSection";
import SolutionSection from "@/components/SolutionSection";
import BenefitsSection from "@/components/BenefitsSection";
import ExamplesSection from "@/components/ExamplesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CTASection from "@/components/CTASection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ParticlesBackground from "@/components/ParticlesBackground";

const Index = () => {
  return (
    <WhatsAppFormProvider>
      <div className="relative min-h-screen bg-background text-foreground">
        {/* Global particles */}
        <ParticlesBackground />
        <Navbar />
        <main className="snap-container">
          <HeroSection />
          <ProblemsSection />
          <SolutionSection />
          <BenefitsSection />
          <ExamplesSection />
          <HowItWorksSection />
          <CTASection />
          <AboutSection />
          <FAQSection />
          <Footer />
        </main>
        <WhatsAppButton />
      </div>
    </WhatsAppFormProvider>
  );
};

export default Index;
