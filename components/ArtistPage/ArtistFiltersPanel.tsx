"use client";

import {
  CHAIN_FILTER_TABS,
  CONTENT_TYPE_FILTER_TABS,
  PERIOD_FILTER_TABS,
  PROTOCOL_FILTER_TABS,
} from "@/lib/timeline/timelineFilters";
import type { ArtistFiltersPanelProps } from "@/types/artistFilters";
import DateRangeFields from "./DateRangeFields";
import FilterSelect from "./FilterSelect";

const ArtistFiltersPanel = ({
  protocol,
  contentType,
  period,
  chain,
  dateFrom,
  dateTo,
  activeFilterCount,
  onProtocolChange,
  onContentTypeChange,
  onPeriodChange,
  onChainChange,
  onDateFromChange,
  onDateToChange,
  onClearDateRange,
  onResetFilters,
}: ArtistFiltersPanelProps) => (
  <div id="artist-filters-panel" className="border-b border-[#1a1a18]/15 py-3.5">
    <div className="flex flex-wrap items-center justify-end gap-x-7 gap-y-3">
      {activeFilterCount > 0 ? (
        <button
          type="button"
          onClick={onResetFilters}
          className="font-archivo text-[13px] leading-none text-[#9a978e] underline decoration-[#1a1a18]/20 underline-offset-[3px] transition-colors hover:text-[#4a463d]"
        >
          Reset
        </button>
      ) : null}
      <FilterSelect
        label="Protocol"
        value={protocol}
        options={PROTOCOL_FILTER_TABS}
        onChange={onProtocolChange}
      />
      <FilterSelect
        label="Content"
        value={contentType}
        options={CONTENT_TYPE_FILTER_TABS}
        onChange={onContentTypeChange}
      />
      <FilterSelect
        label="Chain"
        value={chain}
        options={CHAIN_FILTER_TABS}
        onChange={onChainChange}
        withChainLogo
      />
      <FilterSelect
        label="Period"
        value={period}
        options={PERIOD_FILTER_TABS}
        onChange={onPeriodChange}
        active={period !== "All"}
      />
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
  </div>
);

export default ArtistFiltersPanel;
