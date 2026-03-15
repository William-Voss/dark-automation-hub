import { motion } from "framer-motion";
import { Brain } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const AboutSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto max-w-3xl">
        <motion.div {...fadeInUp} className="glass-card text-center">
          <div className="mx-auto mb-6 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Brain className="h-7 w-7 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Sobre a DarkAutomação</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Somos uma empresa especializada em <strong className="text-foreground">automação de processos com Inteligência Artificial</strong>. 
            Nosso foco é ajudar empresas brasileiras a escalar suas operações usando agentes de IA personalizados.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Cada negócio é único — por isso criamos soluções sob medida que se integram ao seu fluxo de trabalho, 
            reduzem custos e liberam sua equipe para focar no que realmente importa: <strong className="text-foreground">crescer</strong>.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
