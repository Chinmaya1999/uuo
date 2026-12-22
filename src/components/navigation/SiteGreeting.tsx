import { connection } from "next/server";
import { getDb } from "@/lib/portal/store";
import { today } from "@/lib/portal/dates";
import { SiteGreetingCard } from "./SiteGreetingCard";

/** Festival greeting shown to website visitors when an admin ticks "Show on the public website" on an announcement. */
export async function SiteGreeting() {
  await connection(); // read at request time so new greetings appear straight away
  const now = today();
  const a = (await getDb()).announcements.find((x) => x.theme && x.siteUntil && x.siteUntil >= now);
  if (!a || !a.theme) return null;
  return <SiteGreetingCard id={a.id} theme={a.theme} title={a.title} body={a.body} />;
}
