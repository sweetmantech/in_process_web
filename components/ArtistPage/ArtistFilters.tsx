"use client";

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
  return (
    <div className="flex w-full flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-[#1a1a18]/12">
      <ProfileViewTabs active={view} />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-3">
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
        <FilterSelect
          label="Chain"
          value={chain}
          options={CHAIN_FILTER_TABS}
          onChange={onChainChange}
          withChainLogo
        />
        <FilterSelect
          label="Sort"
          value={sort}
          options={SORT_FILTER_TABS}
          onChange={onSortChange}
          active={sort !== "newest"}
        />
      </div>
    </div>
  );
};

export default ArtistFilters;
