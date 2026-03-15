import { motion } from "framer-motion";
import { DollarSign, Rocket, Clock, ShieldCheck, TrendingUp } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const benefits = [
  { icon: DollarSign, title: "Redução de Custos", desc: "Elimine gastos com tarefas operacionais repetitivas." },
  { icon: Rocket, title: "Aumento de Produtividade", desc: "Faça mais em menos tempo com processos automatizados." },
  { icon: Clock, title: "Operação 24 Horas", desc: "Seus agentes de IA nunca dormem, nunca param." },
  { icon: ShieldCheck, title: "Menos Erros", desc: "Processos padronizados eliminam falhas humanas." },
  { icon: TrendingUp, title: "Crescimento Escalável", desc: "Escale sem precisar contratar proporcionalmente." },
];

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="section-padding">
      <div className="container mx-auto">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-sm text-primary font-medium uppercase tracking-wider">Benefícios</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Por que automatizar com IA?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: i * 0.08 }}
              className="glass-card-hover text-center"
            >
              <div className="mx-auto mb-4 h-11 w-11 rounded-lg bg-accent/10 flex items-center justify-center">
                <b.icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-semibold text-sm mb-1">{b.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
