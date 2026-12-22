import { redirect } from "next/navigation";
import { getUser } from "@/lib/portal/auth";

export default async function PortalHome() {
  const user = await getUser();
  if (!user) redirect("/portal/login");
  if (user.mustChangePassword) redirect("/portal/change-password");
  redirect(user.role === "admin" ? "/portal/admin" : user.status === "exited" ? "/portal/employee/documents" : "/portal/employee");
}
