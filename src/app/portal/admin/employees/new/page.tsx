import { requireAdmin } from "@/lib/portal/auth";
import { createEmployee } from "../../../actions/admin";
import { EmployeeForm } from "../../../components/EmployeeForm";
import { PageHeader } from "../../../components/ui";

export const metadata = { title: "Register employee" };

export default async function NewEmployee() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Register employee" sub="Creates a genuine UUO portal account. A one-time temporary password is shown after saving — pass it to the employee, who must change it at first sign-in." />
      <EmployeeForm action={createEmployee} submit="Register & generate login" />
    </>
  );
}
