import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-sage-200 bg-sage-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-center text-sm text-sage-800 sm:flex-row sm:px-8 sm:text-left">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a
          href="#top"
          className="font-semibold underline decoration-sage-400 underline-offset-4 hover:decoration-sage-800"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
