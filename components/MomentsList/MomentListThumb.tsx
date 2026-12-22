import ContentRenderer from "@/components/Renderers";
import type { TimelineMoment } from "@/types/moment";

const THUMB_SIZES = "64px";

const MomentListThumb = ({ moment }: { moment: TimelineMoment }) => (
  <div className="pointer-events-none relative isolate size-16 shrink-0 overflow-hidden rounded bg-[#e6e0d2]">
    <ContentRenderer
      metadata={moment.metadata}
      video={moment.video}
      variant="fill"
      sizes={THUMB_SIZES}
      preferPoster
    />
  </div>
);

export default MomentListThumb;
