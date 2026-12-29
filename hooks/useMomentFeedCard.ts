"use client";

import { TimelineMoment } from "@/types/moment";
import { supportsMomentComments } from "@/lib/moment/supportsMomentComments";
import { formatSalePriceLabel } from "@/lib/moment/formatSalePriceLabel";
import { isMomentSoldOut } from "@/lib/moment/isMomentSoldOut";
import { isInProcessCollectable } from "@/lib/moment/isInProcessCollectable";
import { useMobileDrawersProvider } from "@/providers/MobileDrawersProvider";
import { useUserProvider } from "@/providers/UserProvider";
import { useMomentClick } from "@/hooks/useMomentClick";
import useDownload from "@/hooks/useDownload";
import { getMomentUrl } from "@/lib/moment/getMomentUrl";
import { getShortNameFromChainId } from "@/lib/zora/getShortNameFromChainId";
import truncateAddress from "@/lib/utils/truncateAddress";

export const useMomentFeedCard = (moment: TimelineMoment) => {
  const { openCollect, openComment } = useMobileDrawersProvider();
  const { isPrepared } = useUserProvider();
  const { handleMomentClick, data: metadata } = useMomentClick(moment);
  const { sale } = moment;
  const isSoldOut =
    !isInProcessCollectable(moment.protocol, moment.chain_id) ||
    isMomentSoldOut(sale, moment.sold_out);
  const commentCount = moment.comments ?? 0;
  const showComments = supportsMomentComments({
    protocol: moment.protocol,
    collectionAddress: moment.address,
  });
  const showDownload = Boolean(metadata?.content?.mime?.includes("pdf"));
  const { download, isDownloading } = useDownload(showDownload ? metadata : null);
  const shortName = getShortNameFromChainId(moment.chain_id);
  const collectionName = moment.collection?.name?.trim() || truncateAddress(moment.address);
  const collectionHref = shortName ? `/collection/${shortName}:${moment.address}` : undefined;
  const momentHref = getMomentUrl(moment)?.href;

  const onCollect = () => {
    if (!isPrepared()) return;
    openCollect(moment);
  };

  const onCommentClick = () => {
    openComment(moment);
  };

  const onDownloadClick = () => {
    if (!showDownload || isDownloading) return;
    download();
  };

  return {
    metadata,
    priceLabel: formatSalePriceLabel(sale),
    isSoldOut,
    onCollect,
    onCommentClick,
    onDownloadClick,
    handleMomentClick,
    momentHref,
    commentCount,
    showComments,
    showDownload,
    isDownloading,
    collectionName,
    collectionHref,
  };
};
