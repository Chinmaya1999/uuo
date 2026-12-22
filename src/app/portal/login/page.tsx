import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/portal/auth";
import { getDb } from "@/lib/portal/store";
import { login } from "../actions/auth";
import { ActionForm } from "../components/ActionForm";
import { PasswordInput } from "../components/PasswordInput";
import { Field, inputCls } from "../components/ui";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getUser()) redirect("/portal");
  const noAdmin = !(await getDb()).users.some((u) => u.role === "admin");
  return (
    <div className="grid min-h-svh place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 block"><Image src="/logos/uuo-logo-480.png" unoptimized alt="UUO Innovation" width={120} height={40} style={{ width: 120, height: "auto" }} /></Link>
        <div className="rounded-2xl border border-white/15 bg-card p-6 sm:p-8">
          <h1 className="text-2xl font-bold">Team portal</h1>
          <p className="mt-1 text-sm text-muted">Sign in with the work email HR registered for you.</p>
          {noAdmin && (
            <p className="mt-4 rounded-lg border border-orange/50 bg-orange/10 px-3 py-2 text-sm text-orange">
              No administrator exists yet. Set ADMIN_EMAIL and ADMIN_PASSWORD on the server, then restart.
            </p>
          )}
          <ActionForm action={login} submit="Sign in" className="mt-6 space-y-4" submitClass="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-red px-6 py-2.5 font-semibold text-white hover:brightness-110 disabled:opacity-60">
            <Field label="Email"><input name="email" type="email" required autoComplete="username" className={inputCls} /></Field>
            <Field label="Password"><PasswordInput name="password" required autoComplete="current-password" /></Field>
          </ActionForm>
          <p className="mt-5 text-xs text-muted">Accounts are created by UUO administrators only. Forgot your password? Ask HR to reset it.</p>
        </div>
      </div>
    </div>
  );
}
