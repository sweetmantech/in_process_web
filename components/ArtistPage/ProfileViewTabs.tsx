"use client";

import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { ProfileView } from "@/types/artistFilters";

type Props = {
  active: ProfileView;
};

const VIEW_OPTIONS: { label: ProfileView; displayLabel: string }[] = [
  { label: "timeline", displayLabel: "Timeline" },
  { label: "collected", displayLabel: "Collected" },
];

const ProfileViewTabs = ({ active }: Props) => {
  const router = useRouter();
  const basePath = `/${usePathname().split("/")[1]}`;

  return (
    <nav aria-label="Profile view" className="flex items-end gap-8">
      {VIEW_OPTIONS.map((option) => {
        const isActive = option.label === active;
        return (
          <button
            key={option.label}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              router.push(option.label === "timeline" ? basePath : `${basePath}/collected`);
            }}
            className={cn(
              "-mb-px border-b border-transparent pb-3 font-archivo-heavy text-base leading-none transition-colors duration-150 md:text-lg",
              isActive ? "border-[#1a1a18] text-[#1a1a18]" : "text-[#77736a] hover:text-[#1a1a18]"
            )}
          >
            {option.displayLabel}
          </button>
        );
      })}
    </nav>
  );
};

export default ProfileViewTabs;
