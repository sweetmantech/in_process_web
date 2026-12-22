"use client";

import { useState } from "react";
import MomentsTimeline from "../Timeline/MomentsTimeline";
import { TimelineProvider } from "@/providers/TimelineProvider";
import { Address } from "viem";
import ProfileWithStats from "@/components/ProfileWithStats";
import ArtistFilters from "./ArtistFilters";
import LayoutToggle from "./LayoutToggle";
import { useTimelineLayout } from "@/hooks/useTimelineLayout";
import { useTimelineStats } from "@/hooks/useTimelineStats";
import { formatStatValue } from "@/lib/stats/formatStatValue";
import { localDateToFromIso, localDateToToIso } from "@/lib/timeline/localDateRangeToIso";
import type {
  ChainFilter,
  ContentTypeFilter,
  PeriodFilter,
  ProtocolFilter,
  SortFilter,
} from "@/lib/timeline/timelineFilters";
import type { AnalyticsContentType, AnalyticsPeriod, TimelineProtocol } from "@/types/timeline";
import { PROFILE_TIMELINE_LIMIT } from "@/lib/react-query/profileLimits";

const ArtistPageContent = ({ address }: { address: Address }) => {
  const [protocolFilter, setProtocolFilter] = useState<ProtocolFilter>("All");
  const [contentTypeFilter, setContentTypeFilter] = useState<ContentTypeFilter>("All");
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>("All");
  const [chainFilter, setChainFilter] = useState<ChainFilter>("All");
  const [sortFilter, setSortFilter] = useState<SortFilter>("newest");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const { data: timelineStats, isLoading: isStatsLoading } = useTimelineStats(address);
  const { layout, setLayout } = useTimelineLayout();

  const showStatsLoading = isStatsLoading && !timelineStats;
  const stats = [
    {
      value: String(timelineStats?.created_count ?? 0),
      label: "moments created",
      mobileLabel: "created",
      loading: showStatsLoading,
    },
    {
      value: `${formatStatValue(timelineStats?.eth_archived ?? "0")} ETH`,
      label: "eth archived",
      loading: showStatsLoading,
    },
    {
      value: `$${formatStatValue(timelineStats?.usdc_archived ?? "0", { maximumFractionDigits: 0 })}`,
      label: "usdc archived",
      loading: showStatsLoading,
    },
  ];

  const protocol = protocolFilter === "All" ? undefined : (protocolFilter as TimelineProtocol);
  const contentType =
    contentTypeFilter === "All" ? undefined : (contentTypeFilter as AnalyticsContentType);
  const isCustomPeriod = periodFilter === "custom";
  const period =
    periodFilter === "All" || isCustomPeriod
      ? undefined
      : (periodFilter as AnalyticsPeriod);
  const chainId = chainFilter === "All" ? undefined : Number(chainFilter);
  const from = isCustomPeriod && dateFrom ? localDateToFromIso(dateFrom) : undefined;
  const to = isCustomPeriod && dateTo ? localDateToToIso(dateTo) : undefined;

  const handlePeriodChange = (value: PeriodFilter) => {
    setPeriodFilter(value);
    if (value !== "custom") {
      setDateFrom("");
      setDateTo("");
    }
  };

  const clearDateRange = () => {
    setDateFrom("");
    setDateTo("");
  };

  const resetFilters = () => {
    setProtocolFilter("All");
    setContentTypeFilter("All");
    setChainFilter("All");
    handlePeriodChange("All");
  };

  return (
    <div className="relative flex min-h-full w-full grow flex-col text-[#1c1a17]">
      <div className="relative grow px-[18px] pb-[30px] pt-[22px] md:px-10 md:pb-11 xl:px-14 2xl:px-20 3xl:px-28">
        <ProfileWithStats
          stats={stats}
          toolbar={
            <ArtistFilters
              view="timeline"
              protocol={protocolFilter}
              contentType={contentTypeFilter}
              period={periodFilter}
              chain={chainFilter}
              sort={sortFilter}
              dateFrom={dateFrom}
              dateTo={dateTo}
              onProtocolChange={setProtocolFilter}
              onContentTypeChange={setContentTypeFilter}
              onPeriodChange={handlePeriodChange}
              onChainChange={setChainFilter}
              onSortChange={setSortFilter}
              onDateFromChange={setDateFrom}
              onDateToChange={setDateTo}
              onClearDateRange={clearDateRange}
              onResetFilters={resetFilters}
              layoutToggle={<LayoutToggle layout={layout} onChange={setLayout} />}
            />
          }
        />
        <div className="flex grow flex-col">
          <TimelineProvider
            artistAddress={address}
            curated={false}
            limit={PROFILE_TIMELINE_LIMIT}
            protocol={protocol}
            contentType={contentType}
            period={period}
            chainId={chainId}
            sortOrder={sortFilter === "oldest" ? "created_at_asc" : "created_at_desc"}
            from={from}
            to={to}
          >
            <MomentsTimeline layout={layout} />
          </TimelineProvider>
        </div>
      </div>
    </div>
  );
};

export default ArtistPageContent;
