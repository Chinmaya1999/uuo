import { Button } from "@/components/ui/Button";
import { wrap } from "@/components/ui/Section";
export default function NotFound() {
  return (
    <section className={`${wrap} py-24 sm:py-32`}>
      <p className="text-sm font-semibold text-brand">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-muted">The page you were looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8"><Button href="/">Back to home</Button></div>
    </section>
  );
}
