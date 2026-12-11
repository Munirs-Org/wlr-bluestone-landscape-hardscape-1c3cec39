/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Bluestone Landscape & Hardscape",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Blog","href":"/blog"},{"label":"About","href":"/about"},{"label":"Landscape Services","href":"/landscape-services"},{"label":"Projects","href":"/projects"},{"label":"Contact","href":"/contact"},{"label":"Service Areas","href":"/service-areas"}] },
    cta: {"label":"Request a Design Consultation","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    headerBackground: "#eef0ec",
    navAlignment: "center",
  },
  footer: {
    siteName: "Bluestone Landscape & Hardscape",
    columns: [{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Boulder, CO","href":"/contact?area=boulder"},{"label":"Louisville, CO","href":"/contact?area=louisville"},{"label":"Lafayette, CO","href":"/contact?area=lafayette"},{"label":"Longmont, CO","href":"/contact?area=longmont"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]},{"title":"Explore","links":[{"label":"Landscape Services","href":"/landscape-services"},{"label":"Projects","href":"/projects"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Residential landscape design and installation: flagstone patios, retaining walls, xeriscape planting, drip irrigation and outdoor lighting for Front Range homes. Based in Boulder, CO.",
    contact: {"serviceAreas":["Boulder, CO","Louisville, CO","Lafayette, CO","Longmont, CO"]},
    legal: "© 2026 Bluestone Landscape & Hardscape. All rights reserved.",
  },
};
