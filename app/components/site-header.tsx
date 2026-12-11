"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { siteConfig } from "../../site-config";

const links = [
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Landscape Services", href: "/landscape-services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "Service Areas", href: "/service-areas" },
] as const;
const ctaLabel = "Request a Design Consultation";
const brand = "Bluestone Landscape & Hardscape";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

export default function SiteHeader({ className = "" }: { className?: string; theme?: string; variant?: string } = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className={`sticky top-0 z-50 isolate border-b border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] [transform:translateZ(0)] [font-family:var(--font-body)] ${className}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="relative mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 xl:px-12">
        <Link href="/" aria-label={brand} onClick={() => setOpen(false)} className={`shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt={brand} loading="eager" decoding="sync" className="h-11 w-auto max-w-[240px] object-contain sm:h-14 sm:max-w-[320px]" />
          <span className="sr-only">{brand}</span>
        </Link>
        <div id="site-navigation-panel" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] flex-col gap-5 overflow-y-auto border-b border-[var(--color-border)] bg-[var(--color-background)] px-6 py-5 lg:static lg:flex lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:overflow-visible lg:border-0 lg:p-0`}>
          <nav aria-label="Primary navigation" className="flex min-w-0 flex-col gap-x-5 gap-y-1.5 lg:flex-1 lg:flex-row lg:flex-wrap lg:items-center lg:justify-center">
            {links.map(({ label, href }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={`whitespace-nowrap py-2 text-sm font-medium underline-offset-8 hover:underline aria-[current=page]:underline ${focus}`}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="shrink-0">
            <button type="button" className={`shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:brightness-95 xl:px-5 ${focus}`} onClick={() => {
              setOpen(false);
              window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "quote", ctaLabel } }));
            }}>
              {ctaLabel}
            </button>
          </div>
        </div>
        <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-navigation-panel" onClick={() => setOpen(!open)} className={`grid size-11 shrink-0 place-items-center rounded-md lg:hidden ${focus}`}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
