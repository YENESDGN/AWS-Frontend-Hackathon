"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Vinyl } from "./vinyl";

type NavItem = Readonly<{ href: string; label: string }>;

export function AppHeader({ items }: { items: readonly NavItem[] }) {
  const pathname = usePathname();

  return (
    <header className="border-b border-ink/15 bg-panel">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-6 px-4 py-2 md:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-2 font-display text-lg font-semibold tracking-wide">
          <Vinyl className="size-8" labelClassName="fill-accent" />
          RESONANCE
        </Link>
        <nav aria-label="Ana menü" className="flex flex-wrap gap-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex min-h-11 items-center rounded-full px-3 md:px-4 text-sm font-semibold text-muted transition-colors intent-feedback hover:text-ink aria-[current=page]:bg-wine aria-[current=page]:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
