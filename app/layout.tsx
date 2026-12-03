import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Diana Beauty & Academy | Kigali",
    template: "%s | Diana Beauty & Academy",
  },
  description:
    "Makeup artistry and 3-, 6-, or 9-month beauty training courses with an RTB-accredited certificate in Kimironko, Kigali.",
  openGraph: {
    title: "Diana Beauty & Academy",
    description:
      "Makeup artistry and 3-, 6-, or 9-month beauty training courses with an RTB-accredited certificate in Kigali.",
    type: "website",
    locale: "en_RW",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          className="whatsapp-float"
          href="https://wa.me/250783108070"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Diana Beauty And Academy on WhatsApp"
        >
          <span aria-hidden="true">↗</span> WhatsApp
        </a>
      </body>
    </html>
  );
}
