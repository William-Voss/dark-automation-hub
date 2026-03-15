import { motion } from "framer-motion";
import { MessageCircle, UserPlus, FileText, ShoppingCart, Plug } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
};

const examples = [
  { icon: MessageCircle, title: "Atendimento Automatizado", desc: "Chatbots inteligentes que resolvem dúvidas e qualificam leads automaticamente." },
  { icon: UserPlus, title: "Geração de Leads", desc: "Capture e qualifique leads no piloto automático, 24 horas por dia." },
  { icon: FileText, title: "Tarefas Administrativas", desc: "Relatórios, planilhas e documentos gerados automaticamente pela IA." },
  { icon: ShoppingCart, title: "Automação de Vendas", desc: "Follow-ups, propostas e cobranças enviadas sem intervenção humana." },
  { icon: Plug, title: "Integração de Ferramentas", desc: "Conecte CRM, ERP, WhatsApp e mais em um fluxo inteligente." },
];

const ExamplesSection = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="container mx-auto relative">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <span className="text-sm text-primary font-medium uppercase tracking-wider">Exemplos</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            O que você pode automatizar
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Veja como a IA já está transformando empresas como a sua.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {examples.map((e, i) => (
            <motion.div
              key={e.title}
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: i * 0.08 }}
              className="glass-card-hover group"
            >
              <e.icon className="h-8 w-8 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
              <h3 className="font-display font-semibold mb-2">{e.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamplesSection;
