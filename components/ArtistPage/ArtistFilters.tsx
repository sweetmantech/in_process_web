"use client";

import { useEffect, useState } from "react";
import {
  CHAIN_FILTER_TABS,
  CONTENT_TYPE_FILTER_TABS,
  PERIOD_FILTER_TABS,
  PROTOCOL_FILTER_TABS,
  SORT_FILTER_TABS,
} from "@/lib/timeline/timelineFilters";
import type { ArtistFiltersProps } from "@/types/artistFilters";
import DateRangeFields from "./DateRangeFields";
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
      <div className="flex w-full flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-[#1a1a18]/12">
        <ProfileViewTabs active={view} />

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-3">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="artist-filters-panel"
            onClick={() => setFiltersOpen((open) => !open)}
            className="inline-flex items-center gap-2 rounded-full border border-[#1a1a18]/12 bg-[#fffaf2] px-3 py-2 font-archivo text-[13px] leading-none text-[#1a1a18] transition-colors hover:border-[#1a1a18]/25"
          >
            Filters
            {activeFilterCount > 0 ? (
              <span className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#1a1a18] px-1.5 font-mono text-[11px] leading-none text-[#fffaf2]">
                {activeFilterCount}
              </span>
            ) : null}
            <span
              aria-hidden="true"
              className={`text-[10px] text-[#9a978e] transition-transform ${filtersOpen ? "rotate-180" : ""}`}
            >
              ▾
            </span>
          </button>

          <FilterSelect
            label="Sort"
            value={sort}
            options={SORT_FILTER_TABS}
            onChange={onSortChange}
            active={sort !== "newest"}
          />
        </div>
      </div>

      {filtersOpen ? (
        <div
          id="artist-filters-panel"
          className="mt-3 rounded-[12px] border border-[#1a1a18]/12 bg-[#fffaf2] px-3.5 py-3.5"
        >
          <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            <FilterSelect
              label="Protocol"
              value={protocol}
              options={PROTOCOL_FILTER_TABS}
              onChange={onProtocolChange}
              variant="panel"
            />
            <FilterSelect
              label="Content"
              value={contentType}
              options={CONTENT_TYPE_FILTER_TABS}
              onChange={onContentTypeChange}
              variant="panel"
            />
            <FilterSelect
              label="Chain"
              value={chain}
              options={CHAIN_FILTER_TABS}
              onChange={onChainChange}
              withChainLogo
              variant="panel"
            />
            <FilterSelect
              label="Period"
              value={period}
              options={PERIOD_FILTER_TABS}
              onChange={onPeriodChange}
              active={period !== "All"}
              variant="panel"
            />
          </div>

          {period === "custom" ? (
            <DateRangeFields
              dateFrom={dateFrom}
              dateTo={dateTo}
              onDateFromChange={onDateFromChange}
              onDateToChange={onDateToChange}
              onClear={onClearDateRange}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default ArtistFilters;
