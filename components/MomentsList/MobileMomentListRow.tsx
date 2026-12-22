"use client";

import Link from "next/link";
import { Download, MessageCircle } from "lucide-react";
import { TimelineMoment } from "@/types/moment";
import { useMomentFeedCard } from "@/hooks/useMomentFeedCard";
import LocalDateTime from "@/components/LocalDateTime";
import { cn } from "@/lib/utils";
import MomentListThumb from "./MomentListThumb";

const iconButtonClass =
  "inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md px-1.5 text-[#5c5648] active:bg-[#ece8de]";

const MobileMomentListRow = ({ moment }: { moment: TimelineMoment }) => {
  const {
    metadata,
    priceLabel,
    isSoldOut,
    onCollect,
    onCommentClick,
    onDownloadClick,
    momentHref,
    commentCount,
    showComments,
    showDownload,
    isDownloading,
    collectionName,
  } = useMomentFeedCard(moment);

  return (
    <li className="flex items-center gap-3 border-b border-[#e7e2d7] py-2.5 last:border-b-0">
      <Link
        href={momentHref ?? "#"}
        className="flex min-w-0 flex-1 items-center gap-3 active:opacity-70"
      >
        <MomentListThumb moment={moment} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-spectral-italic text-base leading-tight text-grey-moss-900">
            {metadata?.name || "—"}
          </p>
          <p className="mt-1 truncate font-archivo text-[11px] text-[#6e6a60]">
            {collectionName} · <LocalDateTime value={moment.created_at} />
          </p>
          {priceLabel ? (
            <p className="mt-1 font-archivo-bold text-[11px] uppercase text-tan-gold">
              {priceLabel}
            </p>
          ) : null}
        </div>
      </Link>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <button
          type="button"
          disabled={isSoldOut}
          onClick={() => {
            if (!isSoldOut) onCollect();
          }}
          className={cn(
            "min-h-8 rounded-full px-3.5 font-archivo-medium text-xs",
            isSoldOut
              ? "cursor-default border border-[#e4e0d7] bg-[#f1eee7] text-[#77736a]"
              : "bg-grey-moss-900 text-white active:opacity-80"
          )}
        >
          {isSoldOut ? "Sold Out" : "Collect"}
        </button>
        <div className="flex items-center">
          {showDownload ? (
            <button
              type="button"
              disabled={isDownloading}
              onClick={onDownloadClick}
              className={iconButtonClass}
              aria-label="Download"
            >
              <Download className="size-4" strokeWidth={1.75} />
            </button>
          ) : null}
          {showComments ? (
            <button
              type="button"
              onClick={onCommentClick}
              className={iconButtonClass}
              aria-label={`${commentCount} comments`}
            >
              <MessageCircle className="size-4" strokeWidth={1.75} />
              <span className="font-archivo text-xs tabular-nums">{commentCount}</span>
            </button>
          ) : null}
        </div>
      </div>
    </li>
  );
};

export default MobileMomentListRow;
