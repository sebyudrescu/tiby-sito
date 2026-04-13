import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  objective?: string;
  message?: string;
}

function cleanPhoneNumber(value: string) {
  return value.replace(/[^\d]/g, "");
}

function buildLeadMessage({ name, email, objective, message }: Required<ContactPayload>) {
  return [
    "Nuova richiesta coaching dal sito",
    `Nome: ${name}`,
    `Email: ${email}`,
    objective ? `Obiettivo: ${objective}` : null,
    "Messaggio:",
    message,
  ]
    .filter(Boolean)
    .join("\n");
}

async function persistLead(payload: Required<ContactPayload>) {
  const leadsDir = path.join(process.cwd(), "tmp");
  const leadsPath = path.join(leadsDir, "contact-leads.ndjson");

  await mkdir(leadsDir, { recursive: true });
  await appendFile(
    leadsPath,
    `${JSON.stringify({
      ...payload,
      createdAt: new Date().toISOString(),
      source: "contattaci-page",
    })}\n`,
    "utf8"
  );

  return leadsPath;
}

async function sendContactEmail(to: string, payload: Required<ContactPayload>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">
      <h2>Nuova richiesta coaching</h2>
      <p><strong>Nome:</strong> ${payload.name}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      ${payload.objective ? `<p><strong>Obiettivo:</strong> ${payload.objective}</p>` : ""}
      <p><strong>Messaggio:</strong><br/>${payload.message.replace(/\n/g, "<br/>")}</p>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Nuova richiesta coaching - ${payload.name}`,
      reply_to: payload.email,
      html,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Invio email contatto fallito (${response.status}): ${body}`);
  }

  return true;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    const payload = {
      name: body.name?.trim() || "",
      email: body.email?.trim() || "",
      objective: body.objective?.trim() || "",
      message: body.message?.trim() || "",
    };

    if (!payload.name || !payload.email || !payload.message) {
      return NextResponse.json({ error: "Compila nome, email e messaggio." }, { status: 400 });
    }

    const whatsappNumber = cleanPhoneNumber(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP_NUMBER || "");
    const contactEmail = process.env.CONTACT_TO_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
    const copiedMessage = buildLeadMessage(payload);
    const savedTo = await persistLead(payload);

    if (contactEmail) {
      await sendContactEmail(contactEmail, payload);
    }

    const whatsappUrl = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(copiedMessage)}`
      : undefined;

    const mailtoUrl = contactEmail
      ? `mailto:${contactEmail}?subject=${encodeURIComponent(`Richiesta coaching - ${payload.name}`)}&body=${encodeURIComponent(copiedMessage)}`
      : undefined;

    return NextResponse.json({
      message: whatsappUrl || mailtoUrl ? "Richiesta preparata correttamente." : "Richiesta salvata correttamente.",
      copiedMessage,
      whatsappUrl,
      mailtoUrl,
      savedTo,
      note:
        whatsappUrl || mailtoUrl
          ? "Lead salvato e canale di contatto pronto."
          : "Lead salvato localmente. Per aprire direttamente WhatsApp o email configura NEXT_PUBLIC_CONTACT_WHATSAPP_NUMBER o CONTACT_TO_EMAIL.",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Errore durante la gestione del contatto.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
