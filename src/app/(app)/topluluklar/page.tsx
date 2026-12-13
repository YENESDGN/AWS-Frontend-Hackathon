import type { Metadata } from "next";
import { CommunityPage } from "@/modules/community";

export const metadata: Metadata = { title: "Topluluklar — RESONANCE" };

export default function Page() {
  return <CommunityPage />;
}
