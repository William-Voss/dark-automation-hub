import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { WHATSAPP_URL } from "./WhatsAppButton";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative container mx-auto px-4 md:px-8 text-center pt-24 pb-16">
        <motion.div {...fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-8">
          <Zap className="h-4 w-4 text-primary" strokeWidth={1.5} />
          <span className="text-sm text-primary font-medium">Agentes de IA para Empresas Brasileiras</span>
        </motion.div>

        <motion.h1
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-[-0.04em] max-w-4xl mx-auto mb-6"
        >
          Sua empresa não precisa de mais funcionários.{" "}
          <span className="text-gradient">Precisa de mais inteligência.</span>
        </motion.h1>

        <motion.p
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Automatize processos repetitivos com Agentes de IA e foque no que realmente escala o seu negócio.
        </motion.p>

        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.3 }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-[1.02] shadow-[0_0_30px_hsla(217,91%,60%,0.3)]"
          >
            Falar com Especialista no WhatsApp
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "10x", label: "Mais produtividade" },
            { value: "24/7", label: "Operação contínua" },
            { value: "-70%", label: "Redução de custos" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-bold text-gradient tabular-nums">{s.value}</div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
