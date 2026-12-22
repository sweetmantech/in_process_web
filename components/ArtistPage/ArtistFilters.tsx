"use client";

import { useEffect, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { SORT_FILTER_TABS } from "@/lib/timeline/timelineFilters";
import { cn } from "@/lib/utils";
import type { ArtistFiltersProps } from "@/types/artistFilters";
import ArtistFiltersPanel from "./ArtistFiltersPanel";
import FilterSelect from "./FilterSelect";
import ProfileViewTabs from "./ProfileViewTabs";

const ArtistFilters = ({
  view,
  protocol,
  contentType,
  period,
  chain,
  sort,
  dateFrom,
  dateTo,
  onProtocolChange,
  onContentTypeChange,
  onPeriodChange,
  onChainChange,
  onSortChange,
  onDateFromChange,
  onDateToChange,
  onClearDateRange,
  onResetFilters,
  layoutToggle,
}: ArtistFiltersProps) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeFilterCount = [
    protocol !== "All",
    contentType !== "All",
    period !== "All",
    chain !== "All",
  ].filter(Boolean).length;

  useEffect(() => {
    if (period === "custom") {
      setFiltersOpen(true);
    }
  }, [period]);

  return (
    <div className="w-full">
      <div className="flex w-full flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-[#1a1a18]/15">
        <ProfileViewTabs active={view} />

        <div className="flex min-h-11 items-center gap-4 pb-3">
          <FilterSelect
            label="Sort"
            value={sort}
            options={SORT_FILTER_TABS}
            onChange={onSortChange}
            active={sort !== "newest"}
          />

          <span aria-hidden="true" className="h-3 w-px bg-[#1a1a18]/15" />

          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="artist-filters-panel"
            onClick={() => setFiltersOpen((open) => !open)}
            className={cn(
              "inline-flex items-center gap-1.5 font-archivo text-[13px] leading-none transition-colors duration-150",
              filtersOpen || activeFilterCount > 0
                ? "text-[#1a1a18]"
                : "text-[#4a463d] hover:text-[#1a1a18]"
            )}
          >
            <SlidersHorizontal className="size-3.5" strokeWidth={1.5} />
            Filter
            {activeFilterCount > 0 ? (
              <span className="font-mono text-[11px] text-[#9a978e]">({activeFilterCount})</span>
            ) : null}
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-3 opacity-45 transition-transform duration-150",
                filtersOpen && "rotate-180"
              )}
            />
          </button>

          {layoutToggle}
        </div>
      </div>

      {filtersOpen ? (
        <ArtistFiltersPanel
          protocol={protocol}
          contentType={contentType}
          period={period}
          chain={chain}
          dateFrom={dateFrom}
          dateTo={dateTo}
          activeFilterCount={activeFilterCount}
          onProtocolChange={onProtocolChange}
          onContentTypeChange={onContentTypeChange}
          onPeriodChange={onPeriodChange}
          onChainChange={onChainChange}
          onDateFromChange={onDateFromChange}
          onDateToChange={onDateToChange}
          onClearDateRange={onClearDateRange}
          onResetFilters={onResetFilters}
        />
      ) : null}
    </div>
  );
};

export default ArtistFilters;
