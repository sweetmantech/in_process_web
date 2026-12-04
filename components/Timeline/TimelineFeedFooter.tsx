import { RefObject } from "react";
import { useTimelineProvider } from "@/providers/TimelineProvider";
import FetchMore from "@/components/FetchMore";
import LoadingMoreMoments from "./LoadingMoreMoments";
import LoadMoreError from "./LoadMoreError";
import EndOfMoments from "./EndOfMoments";

type TimelineFeedFooterProps = {
  hasMore: boolean;
  sentinelRef: RefObject<HTMLDivElement | null>;
  columnCount: number;
};

const TimelineFeedFooter = ({ hasMore, sentinelRef, columnCount }: TimelineFeedFooterProps) => {
  const { data, error, hasNextPage, isFetchingNextPage, fetchMore } = useTimelineProvider();

  if (hasMore) return <div ref={sentinelRef} className="h-px" />;
  if (isFetchingNextPage) return <LoadingMoreMoments columnCount={columnCount} />;
  if (error) return <LoadMoreError onRetry={fetchMore} />;
  if (hasNextPage) return <FetchMore fetchMore={fetchMore} />;
  if ((data?.pagination.page ?? 1) > 1) return <EndOfMoments />;
  return null;
};

export default TimelineFeedFooter;
