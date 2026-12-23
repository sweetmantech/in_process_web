import { useMemo } from "react";
import { toTimelineMoment } from "@/lib/collected/toTimelineMoment";
import type { CollectorTransfer } from "@/types/collectorTransfer";

export const useCollectedMoments = (transfers: CollectorTransfer[]) =>
  useMemo(() => transfers.map(toTimelineMoment), [transfers]);
