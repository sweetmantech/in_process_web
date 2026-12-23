"use client";

import { useState } from "react";
import { Address } from "viem";
import ProfileProvider from "@/providers/ProfileProvider";
import ProfileWithStats from "@/components/ProfileWithStats";
import LayoutToggle from "@/components/ArtistPage/LayoutToggle";
import CollectDrawer from "@/components/HomePage/CollectDrawer";
import CommentDrawer from "@/components/HomePage/CommentDrawer";
import CollectedToolbar from "./CollectedToolbar";
import CollectedMomentsGrid from "./CollectedMomentsGrid";
import CollectedMomentsList from "./CollectedMomentsList";
import { useCollectingStats } from "@/hooks/useCollectingStats";
import { useCollectorTransfers } from "@/hooks/useCollectorTransfers";
import { useTimelineLayout } from "@/hooks/useTimelineLayout";
import { formatStatValue } from "@/lib/stats/formatStatValue";
import type { ContentTypeFilter } from "@/lib/timeline/timelineFilters";
import type { AnalyticsContentType } from "@/types/timeline";

const CollectedPageContent = ({ address }: { address: Address }) => {
  const { layout, setLayout } = useTimelineLayout();
  const [contentTypeFilter, setContentTypeFilter] = useState<ContentTypeFilter>("All");
  const contentType =
    contentTypeFilter === "All" ? undefined : (contentTypeFilter as AnalyticsContentType);

  const { data: collectingStats, isLoading: isStatsLoading } = useCollectingStats(address);
  const { collectedCount } = useCollectorTransfers(address);
  const {
    transfers,
    isLoading: isTransfersLoading,
    hasNextPage,
    fetchMore,
  } = useCollectorTransfers(address, contentType);

  const showStatsLoading = isStatsLoading && !collectingStats;
  const showCountLoading = isTransfersLoading && collectedCount == null;
  const stats = [
    {
      value: String(collectedCount ?? 0),
      label: "moments collected",
      mobileLabel: "collected",
      loading: showCountLoading,
    },
    {
      value: `${formatStatValue(collectingStats?.eth_spent ?? "0")} ETH`,
      label: "eth spent",
      loading: showStatsLoading,
    },
    {
      value: `$${formatStatValue(collectingStats?.usdc_spent ?? "0", { maximumFractionDigits: 0 })}`,
      label: "usdc spent",
      loading: showStatsLoading,
    },
  ];

  return (
    <div className="relative flex min-h-full w-full grow flex-col text-[#1c1a17]">
      <div className="relative grow px-[18px] pb-[30px] pt-[22px] md:px-10 md:pb-11 xl:px-14 2xl:px-20 3xl:px-28">
        <ProfileWithStats
          stats={stats}
          toolbar={
            <CollectedToolbar
              active={contentTypeFilter}
              onChange={setContentTypeFilter}
              layoutToggle={<LayoutToggle layout={layout} onChange={setLayout} />}
            />
          }
        />
        {isTransfersLoading ? (
          <div className="py-16 text-center font-archivo text-sm text-[#8a8578]">
            Loading collected moments…
          </div>
        ) : transfers.length === 0 ? (
          <div className="py-16 text-center font-archivo text-sm text-[#8a8578]">
            No collected moments yet.
          </div>
        ) : layout === "list" ? (
          <CollectedMomentsList
            transfers={transfers}
            hasNextPage={hasNextPage}
            fetchMore={fetchMore}
          />
        ) : (
          <CollectedMomentsGrid
            transfers={transfers}
            hasNextPage={hasNextPage}
            fetchMore={fetchMore}
          />
        )}
      </div>
      <CollectDrawer />
      <CommentDrawer />
    </div>
  );
};

const CollectedPage = ({ address }: { address: Address }) => (
  <ProfileProvider address={address}>
    <CollectedPageContent address={address} />
  </ProfileProvider>
);

export default CollectedPage;
