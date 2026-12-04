import { site } from "@/lib/data";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-sage-200/70 blur-3xl motion-safe:animate-float sm:h-96 sm:w-96" />
        <div
          className="absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-sage-300/50 blur-3xl motion-safe:animate-float sm:h-[28rem] sm:w-[28rem]"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8">
        <Reveal>
          <p className="eyebrow">Hello, I&apos;m</p>
        </Reveal>

        <Reveal delay={100}>
          <h1
            id="hero-heading"
            className="mt-2 font-display text-[clamp(6.5rem,26vw,15rem)] font-medium leading-[0.9] tracking-tight text-sage-800"
          >
            {site.name}
            <span className="sr-only"> – {site.role}</span>
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-sage-700 sm:text-2xl">
            {site.tagline}
          </p>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View my work
            </a>
            <a href="#contact" className="btn-secondary">
              Get in touch
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
