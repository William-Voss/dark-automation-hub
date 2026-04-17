"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const WEBHOOK_URL = "https://primary-production-02bf.up.railway.app/webhook/formulario_site";

/** Formata telefone: (XX) XXXX-XXXX (fixo) ou (XX) XXXXX-XXXX (celular com 9) */
function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) {
    return digits.length ? `(${digits}` : "";
  }
  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/** Retorna só os dígitos do telefone */
function getRawPhone(formatted: string): string {
  return formatted.replace(/\D/g, "");
}

/** Valida DDD (11-99) e tamanho 10 ou 11 dígitos; se 11, nono dígito deve ser 9 (celular) */
function validatePhone(raw: string): string | null {
  if (raw.length < 10) return "Telefone deve ter 10 ou 11 dígitos.";
  if (raw.length > 11) return "Telefone deve ter no máximo 11 dígitos.";
  const ddd = parseInt(raw.slice(0, 2), 10);
  if (ddd < 11 || ddd > 99) return "DDD inválido. Use um DDD entre 11 e 99.";
  if (raw.length === 11 && raw[2] !== "9") return "Celular deve começar com 9 após o DDD.";
  return null;
}

type WhatsAppFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
};

const WhatsAppFormDialog = ({ open, onOpenChange, onSuccess }: WhatsAppFormDialogProps) => {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [telefoneError, setTelefoneError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTelefoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setTelefone(formatted);
    setTelefoneError(null);
  };

  const handleTelefoneBlur = () => {
    const raw = getRawPhone(telefone);
    if (raw.length > 0) setTelefoneError(validatePhone(raw));
    else setTelefoneError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const rawTelefone = getRawPhone(telefone);
    const phoneValidation = validatePhone(rawTelefone);
    if (phoneValidation) {
      setTelefoneError(phoneValidation);
      return;
    }
    setTelefoneError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          telefone: telefone.trim(),
          email: email.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error("Falha ao enviar. Tente novamente.");
      }

      onSuccess();
      onOpenChange(false);
      setNome("");
      setTelefone("");
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao enviar formulário.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Antes de ir ao WhatsApp</DialogTitle>
          <DialogDescription>
            Preencha seus dados para que nosso especialista já saiba com quem está falando.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="nome">Nome</Label>
            <Input
              id="nome"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="telefone">Telefone</Label>
            <Input
              id="telefone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="(11) 99999-9999"
              value={telefone}
              onChange={handleTelefoneChange}
              onBlur={handleTelefoneBlur}
              required
              disabled={isSubmitting}
              aria-invalid={!!telefoneError}
              aria-describedby={telefoneError ? "telefone-error" : undefined}
            />
            {telefoneError && (
              <p id="telefone-error" className="text-sm text-destructive">
                {telefoneError}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSubmitting}
            />
          </div>
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar e ir para o WhatsApp"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsAppFormDialog;
