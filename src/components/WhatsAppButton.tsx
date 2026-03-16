import { MessageSquare } from "lucide-react";
import { useWhatsAppForm } from "@/contexts/WhatsAppFormContext";

const WhatsAppButton = () => {
  const { openWhatsAppForm } = useWhatsAppForm();

  return (
    <button
      type="button"
      onClick={openWhatsAppForm}
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_0_20px_hsla(142,70%,45%,0.3)] animate-pulse-glow transition-transform duration-300 hover:scale-110 md:h-16 md:w-16"
    >
      <MessageSquare className="h-7 w-7 text-foreground" strokeWidth={1.5} />
    </button>
  );
};

export default WhatsAppButton;
export { WHATSAPP_URL } from "@/lib/constants";
