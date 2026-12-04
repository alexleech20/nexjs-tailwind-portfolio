import { about } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import HoverTranslate from "./HoverTranslate";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 bg-white/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="A little about me"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-5 text-lg leading-relaxed text-sage-800">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                {typeof p === "string" ? (
                  <p>{p}</p>
                ) : (
                  <p>
                    <HoverTranslate text={p.text} translation={p.translation} />
                  </p>
                )}
              </Reveal>
            ))}
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {about.stats.map((stat, i) => (
              <li key={stat.label}>
                <Reveal delay={i * 120} className="h-full">
                  <div className="h-full rounded-2xl border border-sage-200 bg-sage-50 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <p className="font-display text-4xl text-sage-700">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-base text-sage-700">{stat.label}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
