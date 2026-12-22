"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { TimelineLayout } from "@/types/timeline";

const LAYOUT_PARAM = "layout";

export const useTimelineLayout = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const layout: TimelineLayout = searchParams.get(LAYOUT_PARAM) === "list" ? "list" : "grid";

  const setLayout = (next: TimelineLayout) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "list") params.set(LAYOUT_PARAM, "list");
    else params.delete(LAYOUT_PARAM);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return { layout, setLayout };
};
