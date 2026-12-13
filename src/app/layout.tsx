import type { Metadata } from "next";
import { Caveat, Hanken_Grotesk, Oswald } from "next/font/google";
import { PlayerProvider } from "@/modules/player";
import "./globals.css";

// latin-ext carries ğ, ş, ı and İ.
const oswald = Oswald({ subsets: ["latin", "latin-ext"], variable: "--font-oswald" });
const caveat = Caveat({ subsets: ["latin", "latin-ext"], variable: "--font-caveat" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken" });

export const metadata: Metadata = {
  title: "RESONANCE — Find your frequency",
  description: "Bağımsız müzisyenleri, dinleyicileri ve grupları buluşturan müzik topluluğu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${oswald.variable} ${caveat.variable} ${hanken.variable}`}>
      <body>
        <PlayerProvider>{children}</PlayerProvider>
      </body>
    </html>
  );
}
