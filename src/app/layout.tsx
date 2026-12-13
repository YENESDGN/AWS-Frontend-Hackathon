import type { Metadata } from "next";
import { Besley, Hanken_Grotesk } from "next/font/google";
import { PlayerProvider } from "@/modules/player";
import "./globals.css";

// latin-ext carries ğ, ş, ı and İ.
const besley = Besley({ subsets: ["latin", "latin-ext"], variable: "--font-besley" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken" });

export const metadata: Metadata = {
  title: "RESONANCE — Find your frequency",
  description: "Bağımsız müzisyenleri, dinleyicileri ve grupları buluşturan müzik topluluğu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${besley.variable} ${hanken.variable}`}>
      <body>
        <PlayerProvider>{children}</PlayerProvider>
      </body>
    </html>
  );
}
