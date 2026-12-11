import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutStory from "../components/about-story";
import AboutServiceFactsBand from "../components/about-service-facts-band";
import AboutServiceAreaList from "../components/about-service-area-list";
import AboutConsultationCta from "../components/about-consultation-cta";

export const metadata: Metadata = {
  title: "About Bluestone Landscape & Hardscape by Bluestone",
  description:
    "Discover about bluestone landscape & hardscape with Bluestone Landscape & Hardscape. Offering verified quality and support in Boulder. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutServiceFactsBand />
      <AboutServiceAreaList />
      <AboutConsultationCta />
    </>
  );
}
