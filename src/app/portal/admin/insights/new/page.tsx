import { requireAdmin } from "@/lib/portal/auth";
import { createArticle } from "../../../actions/insights";
import { ArticleForm } from "../../../components/ArticleForm";
import { PageHeader } from "../../../components/ui";

export const metadata = { title: "Write article" };

export default async function NewArticle() {
  const admin = await requireAdmin();
  return (
    <>
      <PageHeader title="Write article" sub="Published articles appear on the Insights page of the website straight away." />
      <ArticleForm action={createArticle} submit="Save article" author={admin.name} />
    </>
  );
}
