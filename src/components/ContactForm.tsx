"use client";

import { useMemo, useState } from "react";

interface ContactSubmitResponse {
  message: string;
  copiedMessage: string;
  whatsappUrl?: string;
  mailtoUrl?: string;
  note?: string;
}

const initialForm = {
  name: "",
  email: "",
  objective: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<ContactSubmitResponse | null>(null);

  const isDisabled = useMemo(() => {
    return loading || !form.name.trim() || !form.email.trim() || !form.message.trim();
  }, [form, loading]);

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleCopy = async () => {
    if (!success?.copiedMessage) return;
    await navigator.clipboard.writeText(success.copiedMessage);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          objective: form.objective,
          message: form.message,
        }),
      });

      const data = (await res.json()) as ContactSubmitResponse & { error?: string };

      if (!res.ok) {
        throw new Error(data.error || "Invio contatto non riuscito.");
      }

      setSuccess(data);
      setForm(initialForm);

      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-[28px] border border-[#F47B00]/25 bg-[#151515] p-6 sm:p-8">
        <p
          className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F47B00]"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Richiesta pronta
        </p>
        <h2
          className="mt-3 text-2xl uppercase tracking-tight text-white"
          style={{ fontFamily: "var(--font-fjalla)" }}
        >
          {success.message}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/65" style={{ fontFamily: "var(--font-barlow)" }}>
          {success.note || "Abbiamo preparato il testo del tuo contatto. Se WhatsApp era configurato, si è aperto automaticamente in una nuova scheda."}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {success.whatsappUrl && (
            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#F47B00] px-6 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#d96e00]"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Apri WhatsApp
            </a>
          )}
          {success.mailtoUrl && (
            <a
              href={success.mailtoUrl}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white/40 hover:bg-white/5"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Apri email
            </a>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white/40 hover:bg-white/5"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Copia messaggio
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSuccess(null)}
          className="mt-5 text-sm font-semibold text-white/65 transition-colors hover:text-white"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Invia un’altra richiesta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          placeholder="Nome"
          className="min-h-13 rounded-2xl bg-[#151515] border border-white/10 px-4 py-3 text-white placeholder-white/35 outline-none transition-colors focus:border-[#F47B00]/45"
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="min-h-13 rounded-2xl bg-[#151515] border border-white/10 px-4 py-3 text-white placeholder-white/35 outline-none transition-colors focus:border-[#F47B00]/45"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          required
        />
      </div>

      <input
        placeholder="Obiettivo principale (facoltativo)"
        className="min-h-13 w-full rounded-2xl bg-[#151515] border border-white/10 px-4 py-3 text-white placeholder-white/35 outline-none transition-colors focus:border-[#F47B00]/45"
        value={form.objective}
        onChange={(e) => updateField("objective", e.target.value)}
      />

      <textarea
        placeholder="Spiegami dove sei adesso, cosa vuoi ottenere e in quanto tempo."
        className="min-h-[160px] w-full rounded-[24px] bg-[#151515] border border-white/10 px-4 py-4 text-white placeholder-white/35 outline-none transition-colors focus:border-[#F47B00]/45"
        value={form.message}
        onChange={(e) => updateField("message", e.target.value)}
        required
      />

      {error && (
        <p className="text-sm text-red-400" style={{ fontFamily: "var(--font-barlow)" }}>
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs uppercase tracking-[0.22em] text-white/38" style={{ fontFamily: "var(--font-barlow)" }}>
          Contatto diretto • risposta rapida • percorso personalizzato
        </p>
        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#F47B00] px-8 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#d96e00] disabled:cursor-not-allowed disabled:opacity-60"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {loading ? "Invio in corso..." : "Invia richiesta"}
        </button>
      </div>
    </form>
  );
}
