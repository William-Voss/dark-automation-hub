import { motion } from "framer-motion";
import { Bot, Workflow, Link, Headphones, Settings } from "lucide-react";
import { fadeInUp, staggerDelay } from "@/lib/animations";

const solutions = [
  { icon: Bot, title: "Agentes de IA", desc: "Assistentes inteligentes que executam tarefas complexas de forma autônoma." },
  { icon: Workflow, title: "Automações Inteligentes", desc: "Fluxos de trabalho que rodam sozinhos, sem intervenção manual." },
  { icon: Link, title: "Integração de Sistemas", desc: "Conecte todas as suas ferramentas em um ecossistema unificado." },
  { icon: Headphones, title: "Atendimento Automatizado", desc: "Responda clientes 24h com IA que entende e resolve." },
  { icon: Settings, title: "Processos Internos", desc: "Automatize tarefas administrativas, financeiras e operacionais." },
];

const SolutionSection = () => {
  return (
    <section id="solucao" className="snap-section section-padding relative">
      <div className="absolute inset-0 hero-glow rotate-180 opacity-50" />
      <div className="container mx-auto relative z-10">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-sm text-primary font-medium uppercase tracking-wider">A Solução</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Automação com <span className="text-gradient">Inteligência Artificial</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A DarkAutomação transforma sua operação manual em uma máquina de escala com agentes de IA personalizados.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {solutions.map((s, i) => (
            <motion.div key={s.title} {...fadeInUp} transition={staggerDelay(i)} className="glass-card-hover text-center group">
              <div className="mx-auto mb-4 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center transition-all duration-500 group-hover:shadow-[0_0_25px_hsla(263,70%,50%,0.3)]">
                <s.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
