import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useWhatsAppForm } from "@/contexts/WhatsAppFormContext";
import { fadeInUp, staggerDelay } from "@/lib/animations";

const CTASection = () => {
  const { openWhatsAppForm } = useWhatsAppForm();
  return (
    <section className="snap-section section-padding relative overflow-hidden flex items-center">
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      {/* Large glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px]" />

      <div className="container mx-auto relative z-10 text-center">
        <motion.h2
          {...fadeInUp}
          className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.04em] max-w-3xl mx-auto mb-6"
        >
          Pronto para <span className="text-gradient">automatizar</span> seu negócio?
        </motion.h2>

        <motion.p {...fadeInUp} transition={staggerDelay(1, 0.1)} className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
          Converse com um especialista e descubra como agentes de IA podem transformar a sua operação.
        </motion.p>

        <motion.div {...fadeInUp} transition={staggerDelay(2, 0.1)}>
          <button type="button" onClick={openWhatsAppForm} className="btn-neon animate-pulse-glow">
            Falar com Especialista no WhatsApp
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
