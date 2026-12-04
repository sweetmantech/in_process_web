"use client";

import { useTimelineProvider } from "@/providers/TimelineProvider";
import { useFeedScroll } from "@/hooks/useFeedScroll";
import MomentFeedCard from "@/components/HomePage/MomentFeedCard";
import TimelineFeedFooter from "@/components/Timeline/TimelineFeedFooter";

const MobileMomentsFeed = () => {
  const { moments } = useTimelineProvider();
  const { visibleMoments, hasMore, sentinelRef } = useFeedScroll(moments);

  return (
    <div className="flex flex-col pb-2">
      {visibleMoments.map((moment, index) => (
        <MomentFeedCard key={moment.id} moment={moment} eager={index < 2} />
      ))}
      <TimelineFeedFooter hasMore={hasMore} sentinelRef={sentinelRef} columnCount={1} />
    </div>
  );
};

export default MobileMomentsFeed;
