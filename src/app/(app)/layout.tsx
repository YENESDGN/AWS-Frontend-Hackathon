import { AppHeader } from "@/shared/ui/app-header";
import { NAV_ITEMS } from "../navigation";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="overflow-x-clip pb-(--tab-bar)">
      <AppHeader items={NAV_ITEMS} homeHref={NAV_ITEMS[0].href} />
      <main className="mx-auto w-full max-w-6xl px-4 pt-5 pb-12 md:px-6 md:pt-8">{children}</main>
    </div>
  );
}
