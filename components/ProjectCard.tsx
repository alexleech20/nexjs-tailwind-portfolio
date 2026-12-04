import type { Project } from "@/lib/data";
import Image from "next/image";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, liveUrl, repoUrl, accent, cardImage } =
    project;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sage-300 hover:shadow-card focus-within:-translate-y-1 focus-within:border-sage-300 focus-within:shadow-card motion-reduce:transform-none motion-reduce:transition-none">
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${accent}`}
      >
        {cardImage ? (
          <Image
            src={cardImage.src}
            alt={cardImage.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 group-focus-within:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/30" />
            <span className="absolute bottom-2 left-5 font-display text-6xl text-sage-900/20">
              {title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl text-sage-900">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:content-['']"
          >
            {title}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </h3>

        <p className="mt-2 flex-1 leading-relaxed text-sage-700">
          {description}
        </p>

        <ul
          aria-label="Technologies used"
          className="mt-5 flex flex-wrap gap-2"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-sage-100 px-3 py-1 text-sm font-medium text-sage-800"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between">
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 text-sm font-semibold text-sage-700"
          >
            View project
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>

          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 text-sm font-semibold text-sage-700 underline decoration-sage-300 underline-offset-4 hover:text-sage-950 hover:decoration-sage-700"
            >
              Code
              <span className="sr-only"> for {title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
