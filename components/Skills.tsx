import { skills } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 bg-white/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Tools I work with"
          description="The technologies I reach for most often."
        />

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map(({ name, icon: Icon }, i) => (
            <li key={name}>
              <Reveal delay={(i % 5) * 70} className="h-full">
                <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-sage-200 bg-sage-50 px-4 py-7 text-center transition duration-300 hover:-translate-y-1 hover:border-sage-400 hover:bg-white hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <Icon
                    aria-hidden="true"
                    className="h-10 w-10 text-sage-600 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="text-base font-medium text-sage-900">
                    {name}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
