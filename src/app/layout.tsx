import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAYA | Luxury Specialty Café & Matcha Bar · Accra, Ghana",
  description:
    "SAYA — Accra's premier luxury specialty café and matcha bar. Ceremonial-grade matcha from Uji, Kyoto · Brazilian açaí · NYC-style cookies · Montreal bagels. Find us in Abelemkpe, Accra.",
  keywords: ["SAYA", "Saya Acai", "café", "Accra", "Ghana", "matcha", "açaí", "Abelemkpe", "luxury café", "specialty coffee", "hojicha"],
  openGraph: {
    title: "SAYA",
    description: "Luxury Specialty Café & Matcha Bar · Abelemkpe, Accra, Ghana.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
