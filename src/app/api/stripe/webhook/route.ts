import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripeClient } from "@/lib/stripe";
import { hasProcessedEvent, persistOrder, type StoredOrderItem } from "@/lib/orders";
import { sendPurchaseConfirmationEmail } from "@/lib/email";

export const runtime = "nodejs";

function formatItemLine(item: StoredOrderItem) {
  const amount = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: item.currency.toUpperCase(),
  }).format(item.amountTotal / 100);
  return `${item.description} x${item.quantity} (${amount})`;
}

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const sig = req.headers.get("stripe-signature");

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook secret mancante" }, { status: 500 });
  }

  const stripe = getStripeClient();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, sig ?? "", webhookSecret);
  } catch (err) {
    const error = err as Error;
    return NextResponse.json({ error: `Webhook error: ${error.message}` }, { status: 400 });
  }

  if (await hasProcessedEvent(event.id)) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 });
        const normalizedItems: StoredOrderItem[] = lineItems.data.map((li) => ({
          description: li.description || "Prodotto",
          quantity: li.quantity ?? 1,
          amountTotal: li.amount_total ?? 0,
          currency: li.currency || (session.currency ?? "eur"),
        }));

        const orderId = `ord_${session.id}`;
        await persistOrder({
          id: orderId,
          stripeEventId: event.id,
          stripeSessionId: session.id,
          paymentIntentId: typeof session.payment_intent === "string" ? session.payment_intent : undefined,
          customerEmail: session.customer_details?.email ?? undefined,
          customerName: session.customer_details?.name ?? undefined,
          amountTotal: session.amount_total ?? 0,
          currency: session.currency ?? "eur",
          paymentStatus: session.payment_status,
          items: normalizedItems,
          createdAt: new Date().toISOString(),
        });

        if (session.customer_details?.email) {
          await sendPurchaseConfirmationEmail({
            to: session.customer_details.email,
            customerName: session.customer_details.name ?? undefined,
            orderId,
            amountTotal: session.amount_total ?? 0,
            currency: session.currency ?? "eur",
            itemLines: normalizedItems.map(formatItemLine),
          });
        }

        break;
      }

      case "checkout.session.async_payment_succeeded":
      case "checkout.session.async_payment_failed":
      case "payment_intent.payment_failed":
      default:
        break;
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    const error = err as Error;
    console.error("Webhook handler error:", error.message);
    return NextResponse.json({ error: "Errore interno webhook" }, { status: 500 });
  }
}
