import { site, socials } from "@/lib/data";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              id="contact-heading"
              eyebrow="Contact"
              title="Let's work together"
              description="Have a project in mind, or just want to say hello? Send a message and I'll get back to you."
            />

            <Reveal delay={150} className="mt-8 space-y-6">
              <p className="text-lg text-sage-800">
                <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-sage-600">
                  Email
                </span>
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium underline decoration-sage-300 underline-offset-4 hover:decoration-sage-700"
                >
                  {site.email}
                </a>
              </p>

              <ul className="flex gap-3" aria-label="Social links">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sage-300 bg-white text-sage-700 transition duration-200 hover:-translate-y-0.5 hover:border-sage-600 hover:text-sage-950 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                      <span className="sr-only">{label} (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="relative rounded-3xl border border-sage-200 bg-white p-6 shadow-sm sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
