import { MessageSquare } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20automação%20com%20IA.";

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg animate-pulse-glow transition-transform duration-300 hover:scale-110 md:h-16 md:w-16"
    >
      <MessageSquare className="h-7 w-7 text-foreground" strokeWidth={1.5} />
    </a>
  );
};

export default WhatsAppButton;
export { WHATSAPP_URL };
