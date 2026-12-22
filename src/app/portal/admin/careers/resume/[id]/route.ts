import { promises as fs } from "fs";
import path from "path";
import { requireAdmin } from "@/lib/portal/auth";
import { DATA_DIR, getDb } from "@/lib/portal/store";
import { RESUME_TYPES } from "@/lib/portal/careers";

/** Admin-only resume download. The file name on disk is never taken from the URL, only from the stored application. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const app = (await getDb()).applications.find((a) => a.id === id);
  if (!app?.resumeFile) return new Response("Not found", { status: 404 });
  const ext = app.resumeFile.split(".").pop() ?? "";
  const type = RESUME_TYPES[ext];
  if (!type || !/^[0-9a-f-]+\.[a-z]+$/.test(app.resumeFile)) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(DATA_DIR, "resumes", app.resumeFile));
    const safeName = `${app.name.replace(/[^\w -]/g, "").trim() || "resume"}.${ext}`;
    return new Response(new Uint8Array(buf), {
      headers: { "Content-Type": type.mime, "Content-Disposition": `attachment; filename="${safeName}"`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return new Response("File missing", { status: 404 });
  }
}
