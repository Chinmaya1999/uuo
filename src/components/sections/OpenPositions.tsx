import Link from "next/link";
import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import { connection } from "next/server";
import { getDb } from "@/lib/portal/store";

/** Live list of open roles, managed from the admin portal. */
export async function OpenPositions() {
  await connection(); // read at request time, not build time
  const jobs = (await getDb()).jobs.filter((j) => j.status === "open").sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (jobs.length === 0) {
    return <p className="mt-3 max-w-2xl text-muted">We don&apos;t have specific openings listed right now. We are always glad to meet people who care about product, sourcing, design, technology and commerce. Introduce yourself below.</p>;
  }
  return (
    <ul className="mt-6 grid gap-4 md:grid-cols-2">
      {jobs.map((j) => (
        <li key={j.id}>
          <Link href={`/careers/${j.slug}`} className="group block h-full rounded-2xl border border-line bg-card p-6 transition hover:border-white/50">
            <h3 className="text-lg font-bold">{j.title}</h3>
            <p className="mt-1 text-sm text-muted">{j.department}</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              {j.location && <span className="inline-flex items-center gap-1.5"><MapPin size={15} aria-hidden="true" />{j.location}</span>}
              <span className="inline-flex items-center gap-1.5"><Clock size={15} aria-hidden="true" />{j.type}</span>
              {j.experience && <span className="inline-flex items-center gap-1.5"><Briefcase size={15} aria-hidden="true" />{j.experience}</span>}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange">View & apply <ArrowRight size={16} aria-hidden="true" className="transition group-hover:translate-x-1" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
