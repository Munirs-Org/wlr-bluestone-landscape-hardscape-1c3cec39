import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceSpecimens from "../../components/wlr-templates-service-areas-service-specimens";
import WlrTemplatesServiceAreasPlanningQuestions from "../../components/wlr-templates-service-areas-planning-questions";
import WlrTemplatesServiceAreasConversionBand from "../../components/wlr-templates-service-areas-conversion-band";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Bluestone | Wlr Templates/Service Areas (Overview)",
  description:
    "Discover wlr templates/service areas with Bluestone Landscape & Hardscape. Delivering dependable quality and verified care in Boulder. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceSpecimens />
      <WlrTemplatesServiceAreasPlanningQuestions />
      <WlrTemplatesServiceAreasConversionBand />
    </>
  );
}