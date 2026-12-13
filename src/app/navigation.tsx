import { Disc3, Guitar, House, MicVocal, Radio, Users } from "lucide-react";

// Only finished pages are listed. Add a line here when a page ships.
export const NAV_ITEMS = [
  { href: "/ana-sayfa", label: "Ana Sayfa", icon: <House size={20} /> },
  { href: "/kesfet", label: "Keşfet", icon: <Radio size={20} /> },
  { href: "/gunun-plagi", label: "Günün Plağı", icon: <Disc3 size={20} /> },
  { href: "/grup-bul", label: "Grup Bul", icon: <Guitar size={20} /> },
  { href: "/duet", label: "Düet", icon: <MicVocal size={20} /> },
  { href: "/topluluklar", label: "Topluluklar", icon: <Users size={20} /> },
] as const;
