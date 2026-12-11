import Link from "next/link";
import { siteConfig } from "../../site-config";

const areas = ["Boulder, CO", "Louisville, CO", "Lafayette, CO", "Longmont, CO"];
const linkClass = "rounded-sm underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary,#2f5d4e)]";

export default function SiteFooter({ className = "" }: { theme?: string; variant?: string; className?: string } = {}) {
  const { contact, legal, tagline } = siteConfig.footer;
  const serviceAreas = areas.map((area) => contact?.serviceAreas?.includes(area) ? area : area);
  const columns = [
    { title: "Service Areas", links: [
      { label: "All Service Areas", href: "/service-areas" },
      ...serviceAreas.map((label) => ({ label, href: `/contact?area=${label.split(",")[0].toLowerCase()}` })),
    ] },
    { title: "Company", links: [
      { label: "Home", href: "/" }, { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" },
    ] },
    { title: "Explore", links: [
      { label: "Landscape Services", href: "/landscape-services" }, { label: "Projects", href: "/projects" },
    ] },
  ];

  return (
    <footer className={`border-t border-[var(--color-border,#ccd3cc)] bg-[var(--color-surface,#ffffff)] text-[var(--color-foreground,#22302a)] ${className}`}>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-16">
        <div className="grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(9rem,1fr)_minmax(7rem,1fr)_minmax(10rem,1fr)] lg:gap-10">
          <div>
            <Link href="/" aria-label="Bluestone Landscape & Hardscape" className={`inline-flex max-w-full ${linkClass}`}>
              <img src="/assets/brand/logo.png" alt="Bluestone Landscape & Hardscape" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
              <span className="sr-only">Bluestone Landscape &amp; Hardscape</span>
            </Link>
            <div className="text-[var(--color-primary,#2f5d4e)]">
              {tagline ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{tagline}</p> : null}
            </div>
            {contact?.phone || contact?.email || contact?.address || contact?.hours ? (
              <address className="mt-4 space-y-2 text-sm not-italic">
                {contact?.phone && <p><a className={linkClass} href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a></p>}
                {contact?.email && <p className="break-all"><a className={linkClass} href={`mailto:${contact.email}`}>{contact.email}</a></p>}
                {contact?.address && <p className="whitespace-pre-line">{contact.address}</p>}
                {contact?.hours && <p className="whitespace-pre-line">{contact.hours}</p>}
              </address>
            ) : null}
          </div>
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-3 font-semibold">{title}</h2>
              <ul className="space-y-2 text-sm leading-relaxed">
                {links.map(({ label, href }) => <li key={href}><Link className={linkClass} href={href}>{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-[var(--color-border,#ccd3cc)] py-5 text-sm text-[var(--color-primary,#2f5d4e)]">
          {typeof legal === "string" && legal.trim() ? legal : "© 2026 Bluestone Landscape & Hardscape. All rights reserved."}
        </div>
      </div>
    </footer>
  );
}
