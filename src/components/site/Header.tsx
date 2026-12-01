"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { btnText } from "@/lib/styles";
import Logo from "@/components/brand/Logo";
import { visibleNav } from "@/lib/team";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const cta = site.home.hero.primaryCta;

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-paper tone-light">
      <div className="wrap flex h-full items-center justify-between">
        <Link href="/" aria-label={`${site.brand.name}, home`} className="mark-host -my-1 flex shrink-0 items-center py-1">
          <Logo animated tone="light" className="h-9" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {visibleNav.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`label inline-flex min-h-11 items-center transition-colors hover:text-fg ${
                  active ? "text-fg underline decoration-gold underline-offset-[10px]" : "text-fg-muted"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link href={cta.href} className={btnText}>
            {cta.label} <span aria-hidden="true">→</span>
          </Link>
        </nav>

        <button
          type="button"
          className="label -mr-2 min-h-11 px-2 text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="rise fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-paper tone-light md:hidden">
          <ul className="wrap pt-2">
            {[...visibleNav, cta].map((l, i) => (
              <li key={l.href} className="flex items-baseline gap-4 border-b border-line py-5">
                <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
                <Link href={l.href} className="font-display text-step-3 text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
