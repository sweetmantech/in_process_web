import { useTimelineProvider } from "@/providers/TimelineProvider";
import NoMomentsFound from "@/components/MomentsGrid/NoMomentsFound";
import TimelineFeedFooter from "@/components/Timeline/TimelineFeedFooter";
import { Skeleton } from "@/components/ui/skeleton";
import { useFeedScroll } from "@/hooks/useFeedScroll";
import useViewport from "@/hooks/useViewport";
import MomentListRow from "./MomentListRow";
import MobileMomentListRow from "./MobileMomentListRow";

const PAGE_SIZE = 50;

const COLUMNS = [
  { label: "Moment", width: "50%" },
  { label: "Released", width: "18%" },
  { label: "Price", width: "12%" },
  { label: "Comments", width: "8%" },
  { label: "", width: "12%" },
];

const headerClass =
  "border-b border-[#e4e0d7] bg-[#f7f5f0] px-3.5 py-3 text-left font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#6e6a60]";

const MomentsList = () => {
  const { moments, isLoading } = useTimelineProvider();
  const { visibleMoments, hasMore, sentinelRef } = useFeedScroll(moments, PAGE_SIZE);
  const isMobile = useViewport() === "mobile";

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

  if (isMobile) {
    return (
      <div className="relative z-30 w-full pb-6">
        <ul className="rounded-lg border border-[#e4e0d7] bg-[#fbfaf7] px-3">
          {visibleMoments.map((moment) => (
            <MobileMomentListRow key={moment.id} moment={moment} />
          ))}
        </ul>
        <TimelineFeedFooter hasMore={hasMore} sentinelRef={sentinelRef} />
      </div>
    );
  }

  return (
    <div className="relative z-30 w-full pb-6">
      <div className="overflow-x-auto rounded-lg border border-[#e4e0d7] bg-[#fbfaf7]">
        <table className="w-full min-w-[760px] border-separate border-spacing-0 [&_tbody_tr:last-child_td]:border-b-0 [&_tbody_tr:last-child_th]:border-b-0">
          <thead>
            <tr>
              {COLUMNS.map((column) => (
                <th
                  key={column.label || "actions"}
                  scope="col"
                  style={{ width: column.width }}
                  className={headerClass}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleMoments.map((moment) => (
              <MomentListRow key={moment.id} moment={moment} />
            ))}
          </tbody>
        </table>
      </div>
      <TimelineFeedFooter hasMore={hasMore} sentinelRef={sentinelRef} />
    </div>
  );
};

export default MomentsList;
