import { requireAdmin } from "@/lib/portal/auth";
import { createJob } from "../../../../actions/careers";
import { JobForm } from "../../../../components/JobForm";
import { PageHeader } from "../../../../components/ui";

export const metadata = { title: "Create opening" };

export default async function NewJob() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Create job opening" sub="Once saved as Open, it is listed on the Careers page and people can apply from the website." />
      <JobForm action={createJob} submit="Publish opening" />
    </>
  );
}
