import type { Metadata } from "next";
import LandscapeServicesHero from "../components/landscape-services-hero";
import LandscapeServicesRuledServiceIndex from "../components/landscape-services-ruled-service-index";
import LandscapeServicesLandscapeSpecimens from "../components/landscape-services-landscape-specimens";
import LandscapeServicesConversionBand from "../components/landscape-services-conversion-band";

export const metadata: Metadata = {
  title: "Boulder Landscape Design And Hardscaping: Bluestone",
  description:
    "Discover boulder landscape design and hardscaping with Bluestone Landscape & Hardscape. Offering verified quality and support in Boulder. Call us now.",
};

export default function LandscapeServicesPage() {
  return (
    <>
      <LandscapeServicesHero />
      <LandscapeServicesRuledServiceIndex />
      <LandscapeServicesLandscapeSpecimens />
      <LandscapeServicesConversionBand />
    </>
  );
}
