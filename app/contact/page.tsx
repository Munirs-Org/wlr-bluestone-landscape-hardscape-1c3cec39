import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactInquiryForm from "../components/contact-inquiry-form";
import ContactProjectPreparationNotes from "../components/contact-project-preparation-notes";
import ContactServiceAreaBand from "../components/contact-service-area-band";

export const metadata: Metadata = {
  title: "Contact Bluestone Landscape & Hardscape: Bluestone",
  description:
    "Discover contact bluestone landscape & hardscape with Bluestone Landscape & Hardscape. Offering verified quality and support in Boulder. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInquiryForm />
      <ContactServiceAreaBand />
      <ContactProjectPreparationNotes />
    </>
  );
}
