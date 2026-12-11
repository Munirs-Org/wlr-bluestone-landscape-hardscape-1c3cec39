import HomeHero from "./components/home-hero";
import HomeServiceSpecimen from "./components/home-service-specimen";
import HomeProjectGallery from "./components/home-project-gallery";
import HomeProcessSteps from "./components/home-process-steps";
import HomeServiceAreaBand from "./components/home-service-area-band";
import HomePlanningPrompts from "./components/home-planning-prompts";
import HomeConversionCta from "./components/home-conversion-cta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceSpecimen />
      <HomeProjectGallery />
      <HomeProcessSteps />
      <HomeServiceAreaBand />
      <HomePlanningPrompts />
      <HomeConversionCta />
    </>
  );
}
