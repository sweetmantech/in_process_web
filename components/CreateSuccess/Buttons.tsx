import { ArrowUpRight, Check, Copy, LayoutGrid, Share2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import Image from "@/components/Image";

interface ButtonsProps {
  shareUrl?: string;
  timelineHref?: string;
  shareTitle?: string;
  shareLabel?: string;
  momentHref?: string;
}

const PRIMARY_BUTTON_CLASS =
  "flex-1 whitespace-nowrap rounded-[12px] px-[15px] py-[15px] font-archivo-bold text-[15px] transition-colors";
const SECONDARY_BUTTON_CLASS =
  "flex-1 rounded-[11px] border border-[#E4E0D7] bg-white p-[12px] font-archivo-medium text-[13.5px] transition-colors hover:bg-[#F7F5F0]";

const Buttons = ({
  shareUrl,
  timelineHref,
  shareTitle = "moment",
  shareLabel = "Share",
  momentHref,
}: ButtonsProps) => {
  const { push } = useRouter();
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareText = useMemo(() => `Just created "${shareTitle}" on In Process.`, [shareTitle]);

  const openWindow = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success("copied!");
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleXShare = () => {
    if (!shareUrl) return;
    openWindow(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    );
  };

  const handleFarcasterShare = () => {
    if (!shareUrl) return;
    openWindow(
      `https://farcaster.xyz/~/compose?text=${encodeURIComponent(shareText)}&embeds[]=${encodeURIComponent(shareUrl)}`
    );
  };

  return (
    <>
      <div className="flex flex-row gap-[11px]">
        <button
          type="button"
          onClick={() => setShareOpen((current) => !current)}
          disabled={!shareUrl}
          className={`${PRIMARY_BUTTON_CLASS} inline-flex items-center justify-center gap-2 bg-grey-moss-900 text-white hover:bg-black disabled:cursor-not-allowed disabled:opacity-50`}
        >
          <Share2 className="size-[18px]" strokeWidth={1.75} />
          {shareLabel}
        </button>
        <button
          type="button"
          onClick={() => timelineHref && push(timelineHref)}
          disabled={!timelineHref}
          className={`${PRIMARY_BUTTON_CLASS} inline-flex items-center justify-center gap-2 border border-[#DCD6CA] bg-transparent font-archivo-medium text-grey-moss-900 hover:bg-[#F1EEE8] disabled:cursor-not-allowed disabled:opacity-50`}
        >
          <LayoutGrid className="size-[18px]" strokeWidth={1.75} />
          <span className="md:hidden">Timeline</span>
          <span className="hidden md:inline">Visit timeline</span>
        </button>
      </div>
      {shareOpen && (
        <div className="mt-[8px] flex flex-row gap-[9px]">
          <button
            type="button"
            onClick={handleXShare}
            disabled={!shareUrl}
            className={`${SECONDARY_BUTTON_CLASS} inline-flex flex-col items-center justify-center gap-1.5 md:flex-row md:gap-[7px] disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <span className="font-archivo-bold whitespace-nowrap leading-none">𝕏</span>
            <span className="whitespace-nowrap">Post</span>
          </button>
          <button
            type="button"
            onClick={handleFarcasterShare}
            disabled={!shareUrl}
            className={`${SECONDARY_BUTTON_CLASS} inline-flex flex-col items-center justify-center gap-1.5 md:flex-row md:gap-[7px] disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <Image src="/images/farcaster.svg" alt="Farcaster icon" width={18} height={18} />
            <span className="whitespace-nowrap">Farcaster</span>
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            disabled={!shareUrl}
            className={`${SECONDARY_BUTTON_CLASS} inline-flex flex-col items-center justify-center gap-1.5 md:flex-row md:gap-[7px] disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {copied ? (
              <Check className="size-4" strokeWidth={1.75} />
            ) : (
              <Copy className="size-4" strokeWidth={1.75} />
            )}
            <span className="whitespace-nowrap">{copied ? "Copied" : "Copy link"}</span>
          </button>
        </div>
      )}
      {momentHref && (
        <Link
          href={momentHref}
          className="mt-3 inline-flex items-center gap-1.5 font-archivo-medium text-[14px] text-[#6B6456] transition-colors hover:text-grey-moss-900"
        >
          View moment
          <ArrowUpRight className="size-[16px]" strokeWidth={1.75} />
        </Link>
      )}
    </>
  );
};

export default Buttons;
