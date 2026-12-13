import type { Metadata } from "next";
import { BandFinderPage } from "@/modules/band-finder";

export const metadata: Metadata = { title: "Grup Bul — RESONANCE" };

export default function Page() {
  return <BandFinderPage />;
}
