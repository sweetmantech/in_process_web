"use client";

import { useState } from "react";
import Image from "@/components/Image";

type Props = {
  src: string;
  name: string;
};

const ProfileAvatar = ({ src, name }: Props) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (src === failedSrc) return null;

  return (
    <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[#e6e0d2] md:size-[72px]">
      <Image
        src={src}
        alt={name}
        fill
        sizes="72px"
        className="object-cover"
        onError={() => setFailedSrc(src)}
      />
    </div>
  );
};

export default ProfileAvatar;
