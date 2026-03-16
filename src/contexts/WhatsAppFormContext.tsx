"use client";

import { createContext, useCallback, useContext, useState } from "react";
import WhatsAppFormDialog from "@/components/WhatsAppFormDialog";
import { WHATSAPP_URL } from "@/lib/constants";

type WhatsAppFormContextValue = {
  openWhatsAppForm: () => void;
};

const WhatsAppFormContext = createContext<WhatsAppFormContextValue | null>(null);

export const WhatsAppFormProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);

  const openWhatsAppForm = useCallback(() => {
    setOpen(true);
  }, []);

  const handleSuccess = useCallback(() => {
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  }, []);

  return (
    <WhatsAppFormContext.Provider value={{ openWhatsAppForm }}>
      {children}
      <WhatsAppFormDialog
        open={open}
        onOpenChange={setOpen}
        onSuccess={handleSuccess}
      />
    </WhatsAppFormContext.Provider>
  );
};

export const useWhatsAppForm = () => {
  const ctx = useContext(WhatsAppFormContext);
  if (!ctx) {
    throw new Error("useWhatsAppForm must be used within WhatsAppFormProvider");
  }
  return ctx;
};
