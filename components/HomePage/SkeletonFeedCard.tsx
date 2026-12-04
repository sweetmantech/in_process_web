import { Skeleton } from "@/components/ui/skeleton";

const SkeletonFeedCard = ({ height }: { height: number }) => (
  <div className="mb-5 overflow-hidden rounded-lg border border-grey-moss-100 bg-white">
    <Skeleton className="w-full rounded-none" style={{ height }} />
    <div className="space-y-2 px-[15px] pb-[15px] pt-[13px]">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-8 w-1/2" />
    </div>
  </div>
);

export default SkeletonFeedCard;
