interface PurchaseEmailInput {
  to: string;
  customerName?: string;
  orderId: string;
  amountTotal: number;
  currency: string;
  itemLines: string[];
}

function formatAmount(amountInCents: number, currency: string) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amountInCents / 100);
}

export async function sendPurchaseConfirmationEmail(input: PurchaseEmailInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("[email] RESEND_API_KEY non configurata: salto invio email.");
    return;
  }

  const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const total = formatAmount(input.amountTotal, input.currency);
  const name = input.customerName || "";

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#111">
      <h2>Pagamento ricevuto ✅</h2>
      <p>Ciao ${name || ""}, grazie per il tuo acquisto.</p>
      <p><strong>Ordine:</strong> ${input.orderId}</p>
      <p><strong>Totale:</strong> ${total}</p>
      <p><strong>Prodotti:</strong></p>
      <ul>
        ${input.itemLines.map((line) => `<li>${line}</li>`).join("")}
      </ul>
      <p>Ti contatteremo a breve con i dettagli operativi.</p>
    </div>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: "Conferma acquisto - Tiberiu Udrescu Coaching",
      html,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Invio email fallito (${res.status}): ${body}`);
  }
}
