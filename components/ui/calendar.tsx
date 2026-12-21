"use client";

import * as React from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 font-archivo text-[#1a1a18]", className)}
      classNames={{
        root: "w-fit",
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: "flex w-full flex-col gap-3",
        nav: "absolute inset-x-0 top-0 flex h-8 w-full items-center justify-between",
        button_previous:
          "inline-flex size-8 items-center justify-center rounded-md text-[#6b675e] transition-colors hover:bg-[#efece4] hover:text-[#1a1a18] disabled:pointer-events-none disabled:opacity-30",
        button_next:
          "inline-flex size-8 items-center justify-center rounded-md text-[#6b675e] transition-colors hover:bg-[#efece4] hover:text-[#1a1a18] disabled:pointer-events-none disabled:opacity-30",
        month_caption: "flex h-8 w-full items-center justify-center px-8",
        caption_label: cn(
          "select-none font-archivo-medium text-sm",
          props.captionLayout?.startsWith("dropdown") &&
            "flex h-7 items-center gap-1 rounded-md pl-2 pr-1 [&>svg]:size-3.5 [&>svg]:text-[#9a978e]"
        ),
        dropdowns: "flex h-8 items-center justify-center gap-1.5 text-sm",
        dropdown_root:
          "relative rounded-md border border-[#ddd8cd] has-[:focus]:border-[#1a1a18]",
        dropdown: "absolute inset-0 cursor-pointer opacity-0",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday:
          "flex-1 select-none font-mono text-[10px] font-normal uppercase tracking-[0.06em] text-[#9a978e]",
        week: "mt-1 flex w-full",
        day: "group/day relative aspect-square size-9 p-0 text-center text-[13px]",
        day_button:
          "inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-[#efece4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1a1a18] disabled:pointer-events-none",
        today: "[&>button]:font-archivo-medium [&>button]:underline [&>button]:underline-offset-4",
        selected:
          "[&>button]:bg-[#1a1a18] [&>button]:text-[#fbfaf7] [&>button]:hover:bg-[#1a1a18]",
        range_start: "rounded-l-md bg-[#efece4]",
        range_middle: "rounded-none bg-[#efece4] [&>button]:bg-transparent [&>button]:text-[#1a1a18]",
        range_end: "rounded-r-md bg-[#efece4]",
        outside: "text-[#c4c0b6]",
        disabled: "text-[#c4c0b6] opacity-60",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className, ...chevronProps }) => {
          const Icon =
            orientation === "left"
              ? ChevronLeft
              : orientation === "right"
                ? ChevronRight
                : ChevronDown;
          return <Icon className={cn("size-4", className)} {...chevronProps} />;
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
