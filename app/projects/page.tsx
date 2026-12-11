import type { Metadata } from "next";
import ProjectsHero from "../components/projects-hero";
import ProjectsProjectGallery from "../components/projects-project-gallery";
import ProjectsInstallationDetails from "../components/projects-installation-details";
import ProjectsConversionCta from "../components/projects-conversion-cta";

export const metadata: Metadata = {
  title: "Bluestone | Boulder County Landscape Projects (HQ)",
  description:
    "Discover boulder county landscape projects with Bluestone Landscape & Hardscape. Offering verified quality and support in Boulder. Call us now.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsProjectGallery />
      <ProjectsInstallationDetails />
      <ProjectsConversionCta />
    </>
  );
}
