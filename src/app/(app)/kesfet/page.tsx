import type { Metadata } from "next";
import { DiscoverPage } from "@/modules/catalog";

export const metadata: Metadata = { title: "Keşfet — RESONANCE" };

export default function Page() {
  return <DiscoverPage />;
}
