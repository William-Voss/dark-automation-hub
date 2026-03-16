import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "O que é automação com IA?",
    a: "É o uso de agentes de inteligência artificial para executar tarefas, processos e operações do seu negócio de forma automática, sem necessidade de intervenção humana constante."
  },
  {
    q: "Minha empresa pode usar IA?",
    a: "Sim! Qualquer empresa com processos repetitivos pode se beneficiar da automação com IA — independente do tamanho ou setor. Fazemos um diagnóstico gratuito para identificar as melhores oportunidades."
  },
  {
    q: "Quanto custa implementar automação?",
    a: "O investimento varia conforme a complexidade do projeto. Trabalhamos com soluções personalizadas e oferecemos uma consultoria inicial sem compromisso para entender suas necessidades."
  },
  {
    q: "Quanto tempo leva para implementar?",
    a: "Projetos simples podem estar rodando em poucos dias. Automações mais complexas geralmente levam de 2 a 4 semanas. Tudo depende da sua operação."
  },
  {
    q: "Preciso ter conhecimento técnico?",
    a: "Não! Nós cuidamos de toda a parte técnica. Você só precisa nos explicar como funciona o seu negócio e nós criamos a solução ideal."
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="snap-section section-padding flex items-center">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="text-center mb-12"
        >
          <span className="text-sm text-primary font-medium uppercase tracking-wider">FAQ</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Perguntas Frequentes</h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.2, 0, 0, 1], delay: i * 0.05 }}
              className="glass-card !p-0 overflow-hidden neon-border"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left transition-colors duration-300 hover:bg-primary/5"
              >
                <span className="font-display font-semibold text-sm md:text-base pr-4">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
                  >
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
