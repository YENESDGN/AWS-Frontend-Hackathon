import { AppHeader } from "@/shared/ui/app-header";

// Only finished pages are listed. Add a line here when a page ships.
const NAV_ITEMS = [
  { href: "/kesfet", label: "Keşfet" },
  { href: "/gunun-plagi", label: "Günün Plağı" },
  { href: "/grup-bul", label: "Grup Bul" },
  { href: "/duet", label: "Düet" },
  { href: "/topluluklar", label: "Topluluklar" },
] as const;

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <AppHeader items={NAV_ITEMS} />
      <main className="mx-auto w-full max-w-5xl px-4 py-6 md:px-6 md:py-10">{children}</main>
    </>
  );
}
