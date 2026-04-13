import { NextRequest, NextResponse } from "next/server";
import { getStripeClient } from "@/lib/stripe";

interface CartItemRequest {
  slug: string;
  title: string;
  price: string;
  image: string;
  quantity: number;
}

function parsePrice(price: string): number {
  const cleaned = price.replace(/[€\s]/g, "").replace(",", ".");
  const value = Number.parseFloat(cleaned);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`Prezzo non valido: ${price}`);
  }
  return Math.round(value * 100);
}

export async function POST(req: NextRequest) {
  try {
    const stripe = getStripeClient();
    const { items }: { items: CartItemRequest[] } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Carrello vuoto" }, { status: 400 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const lineItems = items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "eur",
        unit_amount: parsePrice(item.price),
        product_data: {
          name: item.title,
          images: item.image.startsWith("/") ? [`${appUrl}${item.image}`] : [item.image],
          metadata: { slug: item.slug },
        },
      },
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      payment_method_types: ["card"],
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/cancel`,
      metadata: {
        source: "tiberiu-shop",
        items_count: String(items.reduce((sum, i) => sum + i.quantity, 0)),
        items_slugs: items.map((i) => i.slug).join(","),
      },
      allow_promotion_codes: true,
      shipping_address_collection: undefined,
      phone_number_collection: { enabled: false },
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    const error = err as Error;
    console.error("Stripe session error:", error.message);
    return NextResponse.json({ error: error.message || "Errore checkout" }, { status: 500 });
  }
}
