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

const Index = () => {
  return (
    <WhatsAppFormProvider>
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemsSection />
        <SolutionSection />
        <BenefitsSection />
        <ExamplesSection />
        <HowItWorksSection />
        <CTASection />
        <AboutSection />
        <FAQSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
    </WhatsAppFormProvider>
  );
};

export default Index;
