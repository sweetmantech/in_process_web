"use client";

import CollectedCard from "./CollectedCard";
import FetchMore from "@/components/FetchMore";
import { useMasonryColumns } from "@/hooks/useMasonryColumns";
import { useFeedScroll } from "@/hooks/useFeedScroll";
import { GRID_PRE_MOUNT_COLUMN_CLASSES } from "@/lib/masonry/preMountColumns";
import { cn } from "@/lib/utils";
import type { CollectorTransfer } from "@/types/collectorTransfer";

const RENDER_PAGE_SIZE = 30;

type Props = {
  transfers: CollectorTransfer[];
  hasNextPage: boolean;
  fetchMore: () => void;
};

const CollectedMomentsGrid = ({ transfers, hasNextPage, fetchMore }: Props) => {
  const {
    visibleMoments: visibleTransfers,
    hasMore,
    sentinelRef,
  } = useFeedScroll(transfers, RENDER_PAGE_SIZE);
  const { columns, isPreMount } = useMasonryColumns(visibleTransfers);

  return (
    <>
      <div className="flex w-full gap-3 md:gap-3.5">
        {columns.map((columnTransfers, columnIndex) => (
          <div
            key={columnIndex}
            className={cn(
              "flex min-w-0 flex-1 flex-col",
              isPreMount && GRID_PRE_MOUNT_COLUMN_CLASSES[columnIndex]
            )}
          >
            {columnTransfers.map((transfer) => (
              <CollectedCard key={transfer.id} transfer={transfer} />
            ))}
          </div>
        ))}
      </div>
      {hasMore ? (
        <div ref={sentinelRef} className="h-px" />
      ) : (
        hasNextPage && <FetchMore fetchMore={fetchMore} />
      )}
    </>
  );
};

export default CollectedMomentsGrid;
