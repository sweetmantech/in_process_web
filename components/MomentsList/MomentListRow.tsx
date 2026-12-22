"use client";

import Link from "next/link";
import { Download, MessageCircle } from "lucide-react";
import { TimelineMoment } from "@/types/moment";
import { useMomentFeedCard } from "@/hooks/useMomentFeedCard";
import LocalDateTime from "@/components/LocalDateTime";
import { cn } from "@/lib/utils";
import MomentListThumb from "./MomentListThumb";

const cellClass = "border-b border-[#eeeae1] px-3.5 py-2.5 align-middle";
const iconButtonClass =
  "inline-flex size-8 items-center justify-center gap-1 rounded-md text-[#5c5648] hover:bg-[#ece8de] active:opacity-70";

const MomentListRow = ({ moment }: { moment: TimelineMoment }) => {
  const {
    metadata,
    priceLabel,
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
  } = useMomentFeedCard(moment);
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <tr onClick={handleMomentClick} className="group cursor-pointer hover:bg-[#f4f0e6]">
      <th scope="row" className={cn(cellClass, "max-w-0 text-left font-normal")}>
        <div className="flex min-w-0 items-center gap-3">
          <MomentListThumb moment={moment} />
          <div className="min-w-0">
            <Link
              href={momentHref ?? "#"}
              onClick={stop}
              className="block truncate font-spectral-italic text-base leading-tight text-grey-moss-900 group-hover:text-tan-gold"
            >
              {metadata?.name || "—"}
            </Link>
            <span className="mt-0.5 block truncate font-archivo text-[11px] text-[#6e6a60]">
              {collectionName}
            </span>
          </div>
        </div>
      </th>
      <td className={cn(cellClass, "whitespace-nowrap font-archivo text-[13px] tabular-nums")}>
        <LocalDateTime value={moment.created_at} />
      </td>
      <td className={cn(cellClass, "whitespace-nowrap font-archivo text-[13px] tabular-nums")}>
        {priceLabel ?? "—"}
      </td>
      <td className={cellClass}>
        {showComments ? (
          <button
            type="button"
            onClick={(e) => {
              stop(e);
              onCommentClick();
            }}
            className={cn(iconButtonClass, "w-auto px-2")}
            aria-label={`${commentCount} comments`}
          >
            <MessageCircle className="size-4" strokeWidth={1.75} />
            <span className="font-archivo text-[13px] tabular-nums">{commentCount}</span>
          </button>
        ) : null}
      </td>
      <td className={cellClass}>
        <div className="flex items-center justify-end gap-1">
          {showDownload ? (
            <button
              type="button"
              disabled={isDownloading}
              onClick={(e) => {
                stop(e);
                onDownloadClick();
              }}
              className={iconButtonClass}
              aria-label="Download"
            >
              <Download className="size-4" strokeWidth={1.75} />
            </button>
          ) : null}
          <button
            type="button"
            disabled={isSoldOut}
            onClick={(e) => {
              stop(e);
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
        </div>
      </td>
    </tr>
  );
};

export default MomentListRow;
