import type { Metadata } from "next";
import { DuetPage } from "@/modules/duet";

export const metadata: Metadata = { title: "Düet — RESONANCE" };

export default function Page() {
  return <DuetPage />;
}
