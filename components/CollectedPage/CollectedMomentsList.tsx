"use client";

import FetchMore from "@/components/FetchMore";
import MomentsListView from "@/components/MomentsList/MomentsListView";
import { useCollectedMoments } from "@/hooks/useCollectedMoments";
import { useFeedScroll } from "@/hooks/useFeedScroll";
import type { CollectorTransfer } from "@/types/collectorTransfer";

const PAGE_SIZE = 50;

type Props = {
  transfers: CollectorTransfer[];
  hasNextPage: boolean;
  fetchMore: () => void;
};

const CollectedMomentsList = ({ transfers, hasNextPage, fetchMore }: Props) => {
  const moments = useCollectedMoments(transfers);
  const { visibleMoments, hasMore, sentinelRef } = useFeedScroll(moments, PAGE_SIZE);

  return (
    <div className="w-full pb-6">
      <MomentsListView moments={visibleMoments} dateLabel="Collected" />
      {hasMore ? (
        <div ref={sentinelRef} className="h-px" />
      ) : (
        hasNextPage && <FetchMore fetchMore={fetchMore} />
      )}
    </div>
  );
};

export default CollectedMomentsList;
