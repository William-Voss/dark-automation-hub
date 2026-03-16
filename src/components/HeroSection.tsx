import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useWhatsAppForm } from "@/contexts/WhatsAppFormContext";
import heroImage from "@/assets/dark-ai-hero.jpeg";

const HeroSection = () => {
  const { openWhatsAppForm } = useWhatsAppForm();

  return (
    <section className="snap-section relative flex items-center justify-center">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-transparent z-0" />

      {/* Neon ring glow behind image */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[650px] md:h-[650px] rounded-full z-0"
        style={{
          background: "radial-gradient(circle, hsla(263,70%,50%,0.15) 0%, hsla(217,91%,60%,0.08) 40%, transparent 70%)",
          animation: "ring-pulse 4s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[750px] md:h-[750px] rounded-full z-0"
        style={{
          background: "radial-gradient(circle, hsla(263,70%,50%,0.08) 0%, transparent 60%)",
          animation: "ring-pulse 5s ease-in-out infinite 0.5s",
        }}
      />

      {/* AI Head Image */}
      <div className="absolute inset-0 flex items-center justify-center z-[1]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.5, ease: [0.2, 0, 0, 1] }}
          className="relative"
          style={{ animation: "neural-glow 4s ease-in-out infinite" }}
        >
          <img
            src={heroImage}
            alt="DarkAutomação - Inteligência Artificial"
            className="w-[500px] md:w-[650px] lg:w-[750px] object-contain"
            style={{ animation: "eye-open 2.5s ease-out forwards" }}
          />
          {/* Overlay gradient for blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-transparent" />
        </motion.div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center pt-[65vh] md:pt-[60vh]">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.2, 0, 0, 1] }}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-[-0.04em] max-w-4xl mx-auto mb-5"
        >
          Sua empresa não precisa de mais funcionários.{" "}
          <span className="text-gradient">Precisa de mais inteligência.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2, ease: [0.2, 0, 0, 1] }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Automatize processos repetitivos com Agentes de IA e foque no que realmente escala o seu negócio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.3, ease: [0.2, 0, 0, 1] }}
        >
          <button type="button" onClick={openWhatsAppForm} className="btn-neon">
            Falar com Especialista no WhatsApp
            <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="mt-12 grid grid-cols-3 gap-8 max-w-lg mx-auto"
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
