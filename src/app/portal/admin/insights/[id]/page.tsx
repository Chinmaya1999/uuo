import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { requireAdmin } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { deleteArticle, updateArticle } from "../../../actions/insights";
import { ArticleForm } from "../../../components/ArticleForm";
import { ConfirmButton } from "../../../components/Confirm";
import { PageHeader, btnDanger, btnGhost } from "../../../components/ui";

export const metadata = { title: "Edit article" };

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const article = (await getDb()).articles.find((a) => a.id === id);
  if (!article) notFound();
  const live = article.status === "published";
  return (
    <>
      <PageHeader title={article.title} sub={live ? `Live at ${site.url}/insights/${article.slug}` : "Draft — not visible on the website."}
        actions={<><Link href="/portal/admin/insights" className={btnGhost}>All articles</Link>{live && <a href={`${site.url}/insights/${article.slug}`} target="_blank" rel="noopener noreferrer" className={btnGhost}>View on website</a>}</>} />
      <ArticleForm action={updateArticle} article={article} submit="Save changes" author={admin.name} />
      <form action={deleteArticle} className="mt-6">
        <input type="hidden" name="id" value={article.id} />
        <ConfirmButton message="Delete this article permanently?" className={btnDanger}>Delete article</ConfirmButton>
      </form>
    </>
  );
}
