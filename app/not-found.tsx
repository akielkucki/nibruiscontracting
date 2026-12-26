import Link from "next/link";
import { EstimateButton, textLink } from "@/components/ui/Cta";

export default function NotFound() {
  return (
    <section className="tone-dark bg-ink py-24 sm:py-32">
      <div className="container-page">
        <p className="text-lg font-semibold text-fg-muted">404 · Page not found</p>
        <h1 className="headline headline-page mt-4 max-w-4xl">This Wall’s Still Unfinished</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-fg-soft">
          The page you’re looking for has moved or doesn’t exist. Let’s get you somewhere useful.
        </p>
        <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <EstimateButton />
          <Link href="/" className={textLink}>
            Back to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
