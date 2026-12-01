import { Suspense } from "react";
import { UserList } from "./_components/user-list.component";
import { ListSkeleton } from "@/components/ui/list-skeleton";

export default function UsersPage() {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <UserList />
    </Suspense>
  );
}
