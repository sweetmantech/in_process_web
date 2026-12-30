"use client";

import dynamic from "next/dynamic";
import useMediaContent from "@/hooks/useMediaContent";
import PdfContent from "./PdfContent";
import AudioContent from "./AudioContent";
import VideoContent from "./VideoContent";
import HtmlContent from "./HtmlContent";
import TextContent from "./TextContent";
import ImageContent, { FEED_IMAGE_SIZES } from "./ImageContent";
import GlbContent from "./GlbContent";
import { MomentMetadata, MomentVideo } from "@/types/moment";
import { getYoutubeVideoId } from "@/lib/url/getYoutubeVideoId";
import YoutubeContent from "./YoutubeContent";
import { useCarouselItems } from "@/hooks/useCarouselItems";
import { isModelGltfMime } from "@/lib/media/isModelGltfMime";

const CarouselContent = dynamic(() => import("./CarouselContent"));

interface ContentRendererProps {
  metadata?: MomentMetadata;
  /** Ready streaming playback (Mux); preferred over animation_url for video. */
  video?: MomentVideo | null;
  variant?: "fill" | "natural";
  sizes?: string;
  /** Feed cards: use cover image instead of mounting pdf.js per card. */
  preferPoster?: boolean;
  onRefresh?: () => Promise<string | undefined | void>;
  eager?: boolean;
  highPriority?: boolean;
}

const ContentRenderer = ({
  metadata,
  video,
  variant = "fill",
  sizes = FEED_IMAGE_SIZES,
  preferPoster = false,
  onRefresh,
  eager = false,
  highPriority = false,
}: ContentRendererProps) => {
  const {
    mimeType,
    rawAnimationUri,
    rawContentUri,
    rawImageUri,
    animationUrl,
    animationLoading,
    contentUrl,
    contentLoading,
  } = useMediaContent(metadata);
  const { items: carouselItems } = useCarouselItems(metadata);

  const youtubeId = getYoutubeVideoId(metadata?.external_url ?? "");
  if (youtubeId) return <YoutubeContent videoId={youtubeId} />;

  if (carouselItems.length) {
    return (
      <CarouselContent
        items={carouselItems}
        alt={metadata?.name || metadata?.description || "Moment carousel"}
        variant={variant}
        sizes={sizes}
      />
    );
  }

  if (mimeType.includes("pdf")) {
    if (preferPoster && rawImageUri) {
      return (
        <ImageContent
          rawImageUri={rawImageUri}
          alt={metadata?.name || metadata?.description || "Moment image"}
          variant={variant}
          sizes={sizes}
          eager={eager}
          highPriority={highPriority}
        />
      );
    }
    return <PdfContent animationLoading={animationLoading} animationUrl={animationUrl} />;
  }

  if (mimeType.includes("audio"))
    return (
      <AudioContent
        rawAnimationUri={rawAnimationUri || rawContentUri}
        rawImageUri={rawImageUri}
        variant={variant}
      />
    );

  if (mimeType.includes("video"))
    return (
      <VideoContent
        rawAnimationUri={rawAnimationUri || rawContentUri}
        rawImageUri={rawImageUri}
        video={video}
        variant={variant}
        sizes={sizes}
        onRefresh={onRefresh}
      />
    );

  if (isModelGltfMime(mimeType))
    return (
      <GlbContent
        animationLoading={animationLoading}
        animationUrl={animationUrl}
        poster={rawImageUri || undefined}
        alt={metadata?.name || metadata?.description || "3D model"}
        variant={variant}
      />
    );

  if (mimeType.includes("html"))
    return (
      <HtmlContent
        rawAnimationUri={rawAnimationUri}
        animationLoading={animationLoading}
        animationUrl={animationUrl}
        title={metadata?.name}
      />
    );

  if (mimeType.includes("text/plain"))
    return (
      <TextContent
        contentLoading={contentLoading}
        contentUrl={contentUrl}
        description={metadata?.description || ""}
      />
    );

  return (
    <ImageContent
      rawImageUri={rawImageUri}
      alt={metadata?.name || metadata?.description || "Moment image"}
      variant={variant}
      sizes={sizes}
      eager={eager}
      highPriority={highPriority}
    />
  );
};

export default ContentRenderer;
