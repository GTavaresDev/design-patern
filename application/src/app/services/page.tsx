import { Suspense } from "react";
import { ServiceList } from "./_components/service-list.component";
import { ListSkeleton } from "@/components/ui/list-skeleton";

export default function ServicePage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <ServiceList />
    </Suspense>
  );
}
