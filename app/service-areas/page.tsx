import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasFeaturedAreaGrid from "../components/service-areas-featured-area-grid";
import ServiceAreasLandscapePlanningNotes from "../components/service-areas-landscape-planning-notes";
import ServiceAreasConversionBand from "../components/service-areas-conversion-band";

export const metadata: Metadata = {
  title: "Bluestone | Landscape Design Service Areas (Guide)",
  description:
    "Discover landscape design service areas with Bluestone Landscape & Hardscape. Delivering dependable quality and verified care in Boulder. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasFeaturedAreaGrid />
      <ServiceAreasLandscapePlanningNotes />
      <ServiceAreasConversionBand />
    </>
  );
}
