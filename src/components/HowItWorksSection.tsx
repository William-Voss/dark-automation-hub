import { motion } from "framer-motion";
import { Search, Cpu, Rocket } from "lucide-react";
import { fadeInUp, staggerDelay } from "@/lib/animations";

const steps = [
  { icon: Search, num: "01", title: "Diagnóstico", desc: "Analisamos seus processos e identificamos as maiores oportunidades de automação." },
  { icon: Cpu, num: "02", title: "Criação da Automação", desc: "Desenvolvemos agentes de IA e fluxos personalizados para o seu negócio." },
  { icon: Rocket, num: "03", title: "Implementação", desc: "Colocamos tudo no ar, monitoramos e otimizamos para máxima performance." },
];

const HowItWorksSection = () => {
  return (
    <section id="como-funciona" className="snap-section section-padding relative">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="container mx-auto relative z-10">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-sm text-primary font-medium uppercase tracking-wider">Como Funciona</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Como funciona nossa <span className="text-gradient">Automação Inteligente</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <motion.div key={s.num} {...fadeInUp} transition={staggerDelay(i, 0.15)} className="text-center relative group">
              {/* Connecting line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center relative transition-all duration-500 group-hover:shadow-[0_0_30px_hsla(263,70%,50%,0.25)]">
                <s.icon className="h-7 w-7 text-primary" strokeWidth={1.5} />
                <span className="absolute -top-2 -right-2 font-display text-xs font-bold bg-primary text-primary-foreground rounded-full h-6 w-6 flex items-center justify-center">
                  {s.num}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
