"use client";

import {
  CHAIN_FILTER_TABS,
  CONTENT_TYPE_FILTER_TABS,
  PERIOD_FILTER_TABS,
  PROTOCOL_FILTER_TABS,
  SORT_FILTER_TABS,
} from "@/lib/timeline/timelineFilters";
import type { ArtistFiltersProps } from "@/types/artistFilters";
import FilterSelect from "./FilterSelect";
import ProfileViewTabs from "./ProfileViewTabs";

const ArtistFilters = ({
  view,
  protocol,
  contentType,
  period,
  chain,
  sort,
  onProtocolChange,
  onContentTypeChange,
  onPeriodChange,
  onChainChange,
  onSortChange,
}: ArtistFiltersProps) => {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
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
        />
        <FilterSelect
          label="Chain"
          value={chain}
          options={CHAIN_FILTER_TABS}
          onChange={onChainChange}
          withChainLogo
        />
      </div>

      <div
        aria-hidden
        className="hidden h-3 w-px shrink-0 bg-[#1a1a18]/15 md:block"
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <FilterSelect
          label="Sort"
          value={sort}
          options={SORT_FILTER_TABS}
          onChange={onSortChange}
          active={sort !== "newest"}
        />
        <ProfileViewTabs active={view} />
      </div>
    </div>
  );
};

export default ArtistFilters;
