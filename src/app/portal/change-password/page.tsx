import { redirect } from "next/navigation";
import { getUser } from "@/lib/portal/auth";
import { PASSWORD_RULE } from "@/lib/portal/password";
import { changePassword } from "../actions/auth";
import { ActionForm } from "../components/ActionForm";
import { Field, inputCls } from "../components/ui";

export const metadata = { title: "Change password" };

export default async function ChangePasswordPage() {
  const user = await getUser();
  if (!user) redirect("/portal/login");
  return (
    <div className="grid min-h-svh place-items-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-card p-6 sm:p-8">
        <h1 className="text-2xl font-bold">{user.mustChangePassword ? "Set your own password" : "Change password"}</h1>
        <p className="mt-1 text-sm text-muted">
          {user.mustChangePassword ? "You signed in with a temporary password. Choose a private one to continue." : "You will stay signed in on this device; other devices are signed out."} {PASSWORD_RULE}
        </p>
        <ActionForm action={changePassword} submit="Update password" className="mt-6 space-y-4">
          <Field label={user.mustChangePassword ? "Temporary password" : "Current password"}><input name="current" type="password" required autoComplete="current-password" className={inputCls} /></Field>
          <Field label="New password"><input name="next" type="password" required minLength={8} autoComplete="new-password" className={inputCls} /></Field>
          <Field label="Confirm new password"><input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={inputCls} /></Field>
        </ActionForm>
      </div>
    </div>
  );
}
