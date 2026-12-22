"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { audit, mutate, newId } from "@/lib/portal/store";
import { requireAdmin } from "@/lib/portal/auth";
import { ARTICLE_CATEGORIES, slugifyTitle } from "@/lib/portal/insights";
import { isISODate } from "@/lib/portal/dates";
import type { ActionState, Article } from "@/lib/portal/types";
import { str } from "./util";

const refresh = () => {
  revalidatePath("/portal", "layout");
  revalidatePath("/insights", "layout");
  revalidatePath("/", "layout");
};

function parse(fd: FormData): Omit<Article, "id" | "slug" | "createdAt"> | string {
  const a = {
    title: str(fd, "title"), category: str(fd, "category"), excerpt: str(fd, "excerpt"), body: str(fd, "body"),
    author: str(fd, "author"), publishedOn: str(fd, "publishedOn"),
    status: (str(fd, "status") === "draft" ? "draft" : "published") as Article["status"],
  };
  if (a.title.length < 5 || a.title.length > 140) return "Enter a title (5–140 characters).";
  if (!ARTICLE_CATEGORIES.includes(a.category)) return "Choose a category.";
  if (a.excerpt.length < 20 || a.excerpt.length > 300) return "Write a short summary (20–300 characters).";
  if (a.body.length < 50) return "Write the article (at least 50 characters).";
  if (a.body.length > 30000) return "The article is too long.";
  if (!isISODate(a.publishedOn)) return "Choose the publish date.";
  if (a.author.length > 80) return "The author name is too long.";
  return a;
}

export async function createArticle(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const a = parse(fd);
  if (typeof a === "string") return { error: a };
  const id = newId();
  await mutate((db) => {
    let slug = slugifyTitle(a.title);
    if (db.articles.some((x) => x.slug === slug)) slug = `${slug}-${id.slice(0, 4)}`;
    db.articles.unshift({ id, slug, createdAt: new Date().toISOString(), ...a });
    audit(db, admin.name, `${a.status === "published" ? "Published" : "Saved draft of"} article “${a.title}”`);
  });
  refresh();
  redirect(`/portal/admin/insights/${id}`);
}

export async function updateArticle(fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const a = parse(fd);
  if (typeof a === "string") return { error: a };
  const result = await mutate((db) => {
    const x = db.articles.find((y) => y.id === id);
    if (!x) return { error: "Article not found." } as ActionState;
    Object.assign(x, a); // slug stays the same so shared links keep working
    audit(db, admin.name, `Updated article “${a.title}”`);
    return { ok: a.status === "published" ? "Saved. The website is updated." : "Saved as a draft (not visible on the website)." } as ActionState;
  });
  refresh();
  return result;
}

export async function setArticleStatus(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const status = str(fd, "status") === "draft" ? "draft" : "published";
  await mutate((db) => {
    const x = db.articles.find((y) => y.id === id);
    if (!x) return;
    x.status = status;
    audit(db, admin.name, `${status === "published" ? "Published" : "Unpublished"} article “${x.title}”`);
  });
  refresh();
}

export async function deleteArticle(fd: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const gone = await mutate((db) => {
    const x = db.articles.find((y) => y.id === id);
    if (!x) return false;
    db.articles = db.articles.filter((y) => y.id !== id);
    audit(db, admin.name, `Deleted article “${x.title}”`);
    return true;
  });
  refresh();
  if (gone) redirect("/portal/admin/insights");
}
