import type { ZodError } from "zod";

export const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
/** Whole non-negative number from a form field; empty means 0, anything else invalid gives NaN. */
export const int = (fd: FormData, k: string) => {
  const v = str(fd, k).replace(/,/g, "");
  return v === "" ? 0 : /^\d+$/.test(v) ? Number(v) : NaN;
};
export const firstIssue = (e: ZodError) => e.issues[0]?.message ?? "Please check the form.";
export const pad = (n: number, w = 3) => String(n).padStart(w, "0");
