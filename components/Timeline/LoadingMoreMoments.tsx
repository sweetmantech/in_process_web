import SkeletonFeedCard from "@/components/HomePage/SkeletonFeedCard";
import Spinner from "@/components/ui/spinner";

const heights = [280, 340, 220, 300, 260, 360];

const LoadingMoreMoments = ({ columnCount }: { columnCount: number }) => (
  <div role="status" aria-live="polite">
    <div className="flex gap-5">
      {heights.slice(0, columnCount).map((height, index) => (
        <div key={index} className="min-w-0 flex-1">
          <SkeletonFeedCard height={height} />
        </div>
      ))}
    </div>
    <div className="flex items-center justify-center gap-2 py-4 font-archivo text-sm text-grey-moss-400">
      <Spinner className="size-3.5 border-grey-moss-400" />
      Loading older moments…
    </div>
  </div>
);

export default LoadingMoreMoments;
