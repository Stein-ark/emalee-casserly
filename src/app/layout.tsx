import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Fashion-editorial display serif.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Precise editorial sans for labels & body.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emalee Casserly Beauty Studio — Brow Artistry in Brampton",
  description:
    "Precision brow shaping, lamination and beauty services by Emalee Casserly. An editorial approach to brows — line, symmetry, detail. Brampton studio. 5.0 on Fresha.",
  openGraph: {
    title: "Emalee Casserly Beauty Studio — Brow Artistry",
    description: "Precision brow shaping & lamination by Emalee Casserly, Brampton. 5.0 on Fresha.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} antialiased`}>
      <body className="min-h-screen bg-beige font-sans text-espresso">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
