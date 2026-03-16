import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useWhatsAppForm } from "@/contexts/WhatsAppFormContext";
import { fadeInUp, staggerDelay } from "@/lib/animations";

const CTASection = () => {
  const { openWhatsAppForm } = useWhatsAppForm();
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="container mx-auto relative text-center">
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
          <button
            type="button"
            onClick={openWhatsAppForm}
            className="inline-flex items-center gap-3 rounded-lg bg-primary px-10 py-5 text-lg font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-[1.02] shadow-[0_0_40px_hsla(217,91%,60%,0.35)] animate-pulse-glow"
          >
            Falar com Especialista no WhatsApp
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
