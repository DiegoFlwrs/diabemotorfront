import { redirect } from "next/navigation";
import { AdministrativoView } from "@/features/administrativo/components/administrativo-view";
import { getSessionUser } from "@/lib/auth/session";

export async function AdministrativoContent() {
  const user = await getSessionUser();

  if (!user || user.rol !== "ADMIN") {
    redirect("/dashboard");
  }

  return <AdministrativoView />;
}
