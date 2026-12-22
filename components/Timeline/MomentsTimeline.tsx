import MomentsMasonryGrid from "@/components/HomePage/MomentsMasonryGrid";
import MomentsList from "@/components/MomentsList/MomentsList";
import CollectDrawer from "@/components/HomePage/CollectDrawer";
import CommentDrawer from "@/components/HomePage/CommentDrawer";
import type { TimelineLayout } from "@/types/timeline";

const MomentsTimeline = ({ layout = "grid" }: { layout?: TimelineLayout }) => (
  <>
    {layout === "list" ? <MomentsList /> : <MomentsMasonryGrid />}
    <CollectDrawer />
    <CommentDrawer />
  </>
);

export default MomentsTimeline;
