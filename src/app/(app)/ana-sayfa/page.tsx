import type { Metadata } from "next";
import { HomePage } from "@/modules/home";

export const metadata: Metadata = { title: "Ana Sayfa — RESONANCE" };

export default function Page() {
  return <HomePage />;
}
