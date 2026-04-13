import type { Metadata } from "next";
import { Fjalla_One, Barlow } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { UIProvider } from "@/context/UIContext";

const fjallaOne = Fjalla_One({
  variable: "--font-fjalla",
  subsets: ["latin"],
  weight: ["400"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tiberiu Udrescu Coaching – Programmi di Allenamento",
  description:
    "Coaching 1:1 online con Tiberiu Udrescu: allenamento personalizzato, piano alimentare, check periodici e supporto costante su WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${fjallaOne.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
          <UIProvider>
            <CartProvider>{children}</CartProvider>
          </UIProvider>
        </body>
    </html>
  );
}
