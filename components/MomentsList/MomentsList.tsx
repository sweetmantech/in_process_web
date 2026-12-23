import { useTimelineProvider } from "@/providers/TimelineProvider";
import NoMomentsFound from "@/components/MomentsGrid/NoMomentsFound";
import TimelineFeedFooter from "@/components/Timeline/TimelineFeedFooter";
import { Skeleton } from "@/components/ui/skeleton";
import { useFeedScroll } from "@/hooks/useFeedScroll";
import MomentsListView from "./MomentsListView";

const PAGE_SIZE = 50;

const MomentsList = () => {
  const { moments, isLoading } = useTimelineProvider();
  const { visibleMoments, hasMore, sentinelRef } = useFeedScroll(moments, PAGE_SIZE);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-2 pb-6">
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-md" />
        ))}
      </div>
    );
  }

  if (moments.length === 0) return <NoMomentsFound />;

  return (
    <div className="relative z-30 w-full pb-6">
      <MomentsListView moments={visibleMoments} dateLabel="Released" />
      <TimelineFeedFooter hasMore={hasMore} sentinelRef={sentinelRef} />
    </div>
  );
};

export default MomentsList;
