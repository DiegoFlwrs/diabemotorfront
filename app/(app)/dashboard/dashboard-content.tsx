import { getDashboardPanel } from "@/features/alertas/services/alertas.service";
import { DashboardView } from "@/features/dashboard/components/dashboard-view";

export async function DashboardContent() {
  const panel = await getDashboardPanel();
  return <DashboardView panel={panel} />;
}
