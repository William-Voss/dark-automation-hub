import { motion } from "framer-motion";
import { Clock, AlertTriangle, Users, TrendingDown } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const problems = [
  { icon: Clock, title: "Processos Manuais", desc: "Horas perdidas com tarefas que poderiam ser automatizadas em segundos." },
  { icon: AlertTriangle, title: "Erros Repetitivos", desc: "Falhas humanas que custam dinheiro e prejudicam a experiência do cliente." },
  { icon: Users, title: "Equipes Sobrecarregadas", desc: "Colaboradores gastando tempo com operações ao invés de estratégia." },
  { icon: TrendingDown, title: "Falta de Escala", desc: "Crescimento limitado por processos que não acompanham a demanda." },
];

const ProblemsSection = () => {
  return (
    <section id="problemas" className="section-padding relative">
      <div className="container mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-sm text-primary font-medium uppercase tracking-wider">O Problema</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Sua empresa ainda opera no <span className="text-muted-foreground">modo manual?</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A maioria das empresas perde tempo e dinheiro com processos que a IA resolve em segundos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: i * 0.1 }}
              className="glass-card-hover flex gap-4"
            >
              <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <p.icon className="h-5 w-5 text-destructive" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
