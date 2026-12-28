"use client";

import { useSearchParams } from "next/navigation";

export function Notification() {
  const searchParams = useSearchParams();
  const notice = searchParams.get("notice");

  if (notice !== "registered") {
    return null;
  }

  return (
    <div className="border-b border-emerald-200 bg-emerald-50 px-6 py-3 text-center text-sm text-emerald-900" role="status">
      Account created. You can now sign in.
    </div>
  );
}
