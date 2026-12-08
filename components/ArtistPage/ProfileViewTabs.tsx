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
    <nav aria-label="Profile view" className="flex items-center gap-7">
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
              "-mb-px border-b-2 px-0.5 pb-2.5 pt-1 font-archivo text-[16px] leading-none tracking-[-0.01em] transition-colors duration-150",
              isActive
                ? "border-[#1a1a18] font-medium text-[#1a1a18]"
                : "border-transparent text-[#9a978e] hover:text-[#4a463d]"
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
