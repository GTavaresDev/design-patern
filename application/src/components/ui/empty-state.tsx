"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type EmptyStateAction = {
  label: string;
  href?: string;
  onClick?: () => void;
};

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: EmptyStateAction;
};

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  let actionElement: ReactNode;
  if (action?.href) {
    actionElement = <Link href={action.href} className="rounded-md bg-violet-700 px-4 py-2 text-sm font-medium text-white hover:bg-violet-800">{action.label}</Link>;
  } else if (action?.onClick) {
    actionElement = <button type="button" onClick={action.onClick} className="rounded-md bg-violet-700 px-4 py-2 text-sm font-medium text-white hover:bg-violet-800">{action.label}</button>;
  }

  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-10 text-center">
      {icon && <div aria-hidden="true" className="mb-4 text-zinc-400">{icon}</div>}
      <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-zinc-600">{description}</p>
      {actionElement && <div className="mt-5">{actionElement}</div>}
    </div>
  );
}
