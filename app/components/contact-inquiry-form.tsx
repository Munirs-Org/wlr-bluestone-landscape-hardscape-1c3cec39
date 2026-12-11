"use client";

import { useEffect, useRef, useState } from "react";

const SERVICES = [
  "Landscape design",
  "Flagstone patio",
  "Retaining wall",
  "Xeriscape planting",
  "Drip irrigation",
  "Outdoor lighting",
];

const CITIES = ["Boulder, CO", "Louisville, CO", "Lafayette, CO", "Longmont, CO"];

export default function ContactInquiryForm() {
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("item") || params.get("service") || params.get("model") || params.get("subject");
    if (prefill) {
      const service = form.elements.namedItem("service") as HTMLSelectElement | null;
      if (service) {
        const match = SERVICES.find((s) => s.toLowerCase() === prefill.toLowerCase());
        if (match) service.value = match;
      }
      const msg = form.elements.namedItem("message") as HTMLTextAreaElement | null;
      if (msg && !msg.value) {
        msg.value = `I'm interested in: ${prefill}`;
      }
    }
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("pending");
    setMessage("");
    form.setAttribute("aria-busy", "true");
    // No server-side inquiry destination is configured yet; keep entries and
    // surface an honest status instead of simulating delivery.
    await new Promise((resolve) => setTimeout(resolve, 400));
    form.removeAttribute("aria-busy");
    setStatus("error");
    setMessage(
      "Online submission is not connected yet. Please use the contact details above or check back soon. Your entries are kept in the form."
    );
  }

  const labelClass = "font-body text-sm font-medium text-[#22302a]";
  const inputClass =
    "w-full rounded-md border border-[#ccd3cc] bg-white px-3 py-2.5 font-body text-base text-[#22302a] placeholder:text-[#5c6b62] focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef0ec] focus:border-[#2f5d4e]";

  return (
    <section
      id="project-inquiry"
      aria-labelledby="project-inquiry-heading"
      className="bg-[#eef0ec] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-xs font-medium uppercase tracking-widest text-[#2f5d4e]">
            Project inquiry
          </p>
          <h2
            id="project-inquiry-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#22302a] md:text-4xl"
          >
            Contact Bluestone Landscape &amp; Hardscape Directly
          </h2>
          <p className="mt-4 font-body text-base font-normal leading-relaxed text-[#22302a]">
            Tell us where your project is and what you want to change.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mx-auto mt-10 w-full max-w-xl"
          noValidate
        >
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label htmlFor="inquiry-name" className={labelClass}>
                Name
              </label>
              <input
                id="inquiry-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className={`mt-1.5 ${inputClass}`}
              />
            </div>

            <div>
              <label htmlFor="inquiry-email" className={labelClass}>
                Email
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={`mt-1.5 ${inputClass}`}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="inquiry-service" className={labelClass}>
                  Service
                </label>
                <select
                  id="inquiry-service"
                  name="service"
                  defaultValue=""
                  className={`mt-1.5 ${inputClass}`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="inquiry-city" className={labelClass}>
                  Project city
                </label>
                <select
                  id="inquiry-city"
                  name="city"
                  defaultValue=""
                  className={`mt-1.5 ${inputClass}`}
                >
                  <option value="" disabled>
                    Select a city
                  </option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-message" className={labelClass}>
                Project details
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={5}
                required
                placeholder="Describe your yard and what you would like to change."
                className={`mt-1.5 ${inputClass}`}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={status === "pending"}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#2f5d4e] px-6 py-3 font-body text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#2f5d4e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#eef0ec] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "pending" ? "Sending…" : "Send inquiry"}
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`font-body text-sm leading-relaxed ${
                status === "error" ? "text-[#8a3b2a]" : "text-[#22302a]"
              }`}
            >
              {message}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
