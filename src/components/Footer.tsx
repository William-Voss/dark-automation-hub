import { useWhatsAppForm } from "@/contexts/WhatsAppFormContext";

const Footer = () => {
  const { openWhatsAppForm } = useWhatsAppForm();
  return (
    <footer className="border-t border-primary/10 py-12 px-4 md:px-8 relative">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <a href="#" className="font-display text-xl font-bold tracking-tight">
              <span className="text-foreground">Dark</span>
              <span className="text-gradient">Automação</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">Automação de processos com Inteligência Artificial</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <a href="#problemas" className="hover:text-foreground transition-colors">Problemas</a>
            <a href="#solucao" className="hover:text-foreground transition-colors">Soluções</a>
            <a href="#beneficios" className="hover:text-foreground transition-colors">Benefícios</a>
            <a href="#como-funciona" className="hover:text-foreground transition-colors">Como Funciona</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </div>

          <button
            type="button"
            onClick={openWhatsAppForm}
            className="rounded-lg bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/20 transition-all duration-300 hover:shadow-[0_0_20px_hsla(263,70%,50%,0.15)]"
          >
            Falar no WhatsApp
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-primary/5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} DarkAutomação. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
