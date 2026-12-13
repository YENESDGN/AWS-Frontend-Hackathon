"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LOGO_CLASS, LogoMark } from "./logo";

type NavItem = Readonly<{ href: string; label: string; icon: ReactNode }>;

/** One menu: a tab bar under the thumb on phones, a row beside the logo from md up. */
export function AppHeader({ items, homeHref }: Readonly<{ items: readonly NavItem[]; homeHref: string }>) {
  const pathname = usePathname();

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 pt-5 md:px-6">
      <Link href={homeHref} className={LOGO_CLASS}>
        <LogoMark />
        resonance
      </Link>
      <nav
        data-tab-bar
        aria-label="Ana menü"
        className="fixed inset-x-0 bottom-0 z-30 grid h-(--tab-bar) auto-cols-fr grid-flow-col border-t border-ink/25 bg-ground md:static md:flex md:h-auto md:gap-2 lg:gap-4 md:border-0 md:bg-transparent"
      >
        {items.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? "page" : undefined}
            className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-0.5 font-display text-[0.6875rem] text-muted transition-colors intent-feedback hover:text-ink aria-[current=page]:text-acid md:border-b-2 md:border-ink/25 md:px-1 md:font-mono md:text-xs md:font-bold md:whitespace-nowrap lg:text-sm md:text-ink md:hover:border-ink md:aria-[current=page]:border-acid"
          >
            <span className="md:hidden">{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
