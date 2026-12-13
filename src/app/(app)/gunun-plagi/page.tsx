import type { Metadata } from "next";
import { DailyPage } from "@/modules/daily-spin";

export const metadata: Metadata = { title: "Günün Plağı — RESONANCE" };

export default function Page() {
  return <DailyPage />;
}
