import { ARTICLE_CATEGORIES } from "@/lib/portal/insights";
import { today } from "@/lib/portal/dates";
import type { ActionState, Article } from "@/lib/portal/types";
import { ActionForm } from "./ActionForm";
import { Card, Field, inputCls } from "./ui";

export function ArticleForm({ action, article, submit, author }: { action: (fd: FormData) => Promise<ActionState>; article?: Article; submit: string; author: string }) {
  return (
    <ActionForm action={action} submit={submit}>
      {article && <input type="hidden" name="id" value={article.id} />}
      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" className="sm:col-span-2"><input name="title" required maxLength={140} defaultValue={article?.title} className={inputCls} /></Field>
          <Field label="Category"><select name="category" defaultValue={article?.category ?? ARTICLE_CATEGORIES[0]} className={inputCls}>{ARTICLE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Publish date"><input type="date" name="publishedOn" required defaultValue={article?.publishedOn ?? today()} className={inputCls} /></Field>
          <Field label="Short summary" hint="Shown on the Insights list and in search results (20–300 characters)." className="sm:col-span-2"><textarea name="excerpt" required rows={2} maxLength={300} defaultValue={article?.excerpt} className={inputCls} /></Field>
          <Field label="Article" hint="Plain text. Leave a blank line between paragraphs." className="sm:col-span-2"><textarea name="body" required rows={14} maxLength={30000} defaultValue={article?.body} className={inputCls} /></Field>
          <Field label="Author"><input name="author" maxLength={80} defaultValue={article?.author ?? author} className={inputCls} /></Field>
          <Field label="Status" hint="Only published articles appear on the website.">
            <select name="status" defaultValue={article?.status ?? "published"} className={inputCls}><option value="published">Published — visible on the website</option><option value="draft">Draft — hidden</option></select>
          </Field>
        </div>
      </Card>
    </ActionForm>
  );
}
