"use client";
import { wrap } from "@/components/ui/Section";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className={`${wrap} py-24 sm:py-32`}>
      <p className="text-sm font-semibold text-red">Error</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Something went wrong</h1>
      <button onClick={reset} className="mt-8 min-h-12 rounded-md bg-red px-6 font-semibold text-white hover:brightness-110">Try again</button>
    </section>
  );
}
