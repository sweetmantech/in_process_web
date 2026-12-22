"use client";

import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TimelineLayout } from "@/types/timeline";

type Props = {
  layout: TimelineLayout;
  onChange: (layout: TimelineLayout) => void;
};

const OPTIONS = [
  { value: "grid", label: "Grid view", Icon: LayoutGrid },
  { value: "list", label: "List view", Icon: List },
] as const;

const LayoutToggle = ({ layout, onChange }: Props) => (
  <div
    role="group"
    aria-label="Layout"
    className="inline-flex gap-0.5 rounded-md bg-[#ece8de] p-0.5"
  >
    {OPTIONS.map(({ value, label, Icon }) => {
      const isActive = layout === value;
      return (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={isActive}
          onClick={() => onChange(value)}
          className={cn(
            "inline-flex h-7 w-8 items-center justify-center rounded transition-colors duration-150",
            isActive
              ? "bg-[#fbfaf7] text-[#1a1a18] shadow-[0_1px_2px_rgba(27,21,4,0.12)]"
              : "text-[#6e6a60] hover:text-[#1a1a18]"
          )}
        >
          <Icon className="size-4" strokeWidth={1.75} />
        </button>
      );
    })}
  </div>
);

export default LayoutToggle;
