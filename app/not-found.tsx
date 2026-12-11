import Link from "next/link";
import { EstimateButton } from "@/components/ui/Cta";

export default function NotFound() {
  return (
    <section className="container-page py-24 sm:py-32">
      <div className="max-w-3xl border-t border-ink pt-8">
        <p className="label-caps text-ink-muted">404 · Page not found</p>
        <h1 className="headline mt-6 text-5xl sm:text-6xl">This wall’s still unfinished.</h1>
        <p className="mt-6 max-w-md text-lg text-ink-soft">
          The page you’re looking for has moved or doesn’t exist. Let’s get you somewhere useful.
        </p>
        <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <EstimateButton />
          <Link href="/" className="font-semibold text-ink underline decoration-rule underline-offset-[6px] hover:decoration-ink">
            Back to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
