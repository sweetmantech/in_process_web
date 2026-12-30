"use client";

import { ImagePlus, Loader2 } from "lucide-react";
import Image from "@/components/Image";
import type { Ref } from "react";
import { useAvatarUpload } from "@/hooks/useAvatarUpload";
import { AVATAR_ACCEPT } from "@/lib/avatar/avatarConsts";

interface AvatarEditorProps {
  avatarUrl?: string | null;
  name: string;
  refetch: () => Promise<unknown>;
  containerRef?: Ref<HTMLDivElement>;
}

const AvatarEditor = ({ avatarUrl, name, refetch, containerRef }: AvatarEditorProps) => {
  const { isUploading, onFileChange, removeAvatar } = useAvatarUpload(refetch);

  return (
    <div ref={containerRef} className="flex shrink-0 flex-col items-center gap-1">
      <label
        aria-label={avatarUrl ? "Change avatar" : "Upload avatar"}
        className="relative flex size-14 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-[rgba(28,26,23,0.3)] bg-[#f1eee7] text-[#8a8578] md:size-[72px]"
      >
        {avatarUrl ? (
          <Image src={avatarUrl} alt={name} fill sizes="72px" className="object-cover" />
        ) : (
          <ImagePlus className="size-5" strokeWidth={1.5} />
        )}
        {isUploading ? (
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
            <Loader2 className="size-5 animate-spin" />
          </span>
        ) : null}
        <input
          type="file"
          accept={AVATAR_ACCEPT.join(",")}
          disabled={isUploading}
          onChange={onFileChange}
          className="sr-only"
        />
      </label>
      {avatarUrl && !isUploading ? (
        <button
          type="button"
          onClick={removeAvatar}
          className="font-archivo text-[11px] text-[#8a8578] underline underline-offset-2 hover:text-[#1c1a17]"
        >
          Remove
        </button>
      ) : null}
    </div>
  );
};

export default AvatarEditor;
