import { motion } from "framer-motion";
import { Search, Cpu, Rocket } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const steps = [
  { icon: Search, num: "01", title: "Diagnóstico", desc: "Analisamos seus processos e identificamos as maiores oportunidades de automação." },
  { icon: Cpu, num: "02", title: "Criação da Automação", desc: "Desenvolvemos agentes de IA e fluxos personalizados para o seu negócio." },
  { icon: Rocket, num: "03", title: "Implementação", desc: "Colocamos tudo no ar, monitoramos e otimizamos para máxima performance." },
];

const HowItWorksSection = () => {
  return (
    <section id="como-funciona" className="section-padding">
      <div className="container mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-sm text-primary font-medium uppercase tracking-wider">Como Funciona</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Como funciona nossa <span className="text-gradient">Automação Inteligente</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: i * 0.15 }}
              className="text-center relative"
            >
              <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center relative">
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
