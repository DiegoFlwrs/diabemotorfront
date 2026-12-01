import { Suspense } from "react";
import { AdministrativoSkeleton } from "@/features/administrativo/components/administrativo-skeleton";
import { AdministrativoContent } from "./administrativo-content";

export default function AdministrativoPage() {
  return (
    <Suspense fallback={<AdministrativoSkeleton />}>
      <AdministrativoContent />
    </Suspense>
  );
}
