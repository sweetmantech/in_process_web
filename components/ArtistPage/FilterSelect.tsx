"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ChainLogo from "@/components/MomentsGrid/ChainLogo";
import { cn } from "@/lib/utils";
import type { FilterSelectProps } from "@/types/artistFilters";

function FilterSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  withChainLogo = false,
  active,
}: FilterSelectProps<T>) {
  const isActive = active ?? value !== "All";

  return (
    <Select value={value} onValueChange={(v) => onChange(v as T)}>
      <SelectTrigger
        className={cn(
          "h-auto min-h-0 w-auto gap-1.5 border-0 bg-transparent px-0 py-0 font-archivo text-left shadow-none transition-colors duration-150 focus:ring-0 focus:ring-offset-0",
          "[&>span]:![display:flex] [&>span]:items-center [&>span]:overflow-visible [&>span]:whitespace-nowrap [&>span]:![-webkit-line-clamp:none]",
          "[&_svg]:size-3 [&_svg]:shrink-0 [&_svg]:opacity-45 [&_svg]:transition-transform [&[data-state=open]_svg]:rotate-180",
          "data-[state=open]:opacity-100"
        )}
      >
        <span className="flex items-center gap-1.5 leading-none">
          <span className="font-mono text-[9px] font-normal uppercase tracking-[0.08em] text-[#9a978e]">
            {label}
          </span>
          <span
            className={cn(
              "text-[13px] leading-none",
              isActive ? "font-archivo-medium text-[#1a1a18]" : "text-[#4a463d]"
            )}
          >
            <SelectValue />
          </span>
        </span>
      </SelectTrigger>
      <SelectContent
        className="min-w-[160px] rounded-[12px] border border-[#ddd8cd] bg-[#fbfaf7] p-1.5 shadow-[0_14px_34px_rgba(30,26,18,0.16)]"
        position="popper"
        sideOffset={8}
      >
        {options.map((option) => (
          <SelectItem
            key={option.label}
            value={option.label}
            className="cursor-pointer rounded-[8px] py-2 pl-2.5 pr-7 font-archivo text-[13px] text-[#1a1a18] focus:bg-[#efece4] focus:text-[#1a1a18] data-[highlighted]:bg-[#efece4] data-[state=checked]:bg-[#efece4] data-[state=checked]:font-medium"
          >
            <span className="flex items-center gap-1.5">
              {withChainLogo && option.label !== "All" ? (
                <ChainLogo chainId={Number(option.label)} />
              ) : null}
              {option.displayLabel}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default FilterSelect;
