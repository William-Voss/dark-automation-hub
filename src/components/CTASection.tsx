import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppButton";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const CTASection = () => {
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

        <motion.p
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="text-lg text-muted-foreground max-w-xl mx-auto mb-10"
        >
          Converse com um especialista e descubra como agentes de IA podem transformar a sua operação.
        </motion.p>

        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg bg-primary px-10 py-5 text-lg font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-[1.02] shadow-[0_0_40px_hsla(217,91%,60%,0.35)] animate-pulse-glow"
          >
            Falar com Especialista no WhatsApp
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
