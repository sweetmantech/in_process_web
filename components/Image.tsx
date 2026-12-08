"use client";

import NextImage, { type ImageProps } from "next/image";
import imageLoader from "@/lib/media/imageLoader";

export type { ImageProps };

/** Drop-in next/image with the custom loader always applied (Turbopack skips loaderFile). */
const Image = ({ loader = imageLoader, ...props }: ImageProps) => (
  <NextImage loader={loader} {...props} />
);

export default Image;
