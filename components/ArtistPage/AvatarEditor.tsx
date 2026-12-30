"use client";

import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import Image from "@/components/Image";
import type { ChangeEvent, Ref } from "react";
import { AVATAR_ACCEPT } from "@/lib/avatar/avatarConsts";

interface AvatarEditorProps {
  avatarUrl?: string | null;
  name: string;
  isUploading?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
  containerRef?: Ref<HTMLDivElement>;
}

const AvatarEditor = ({
  avatarUrl,
  name,
  isUploading = false,
  onSelect,
  onRemove,
  containerRef,
}: AvatarEditorProps) => {
  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) onSelect(file);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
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
          aria-label="Remove avatar"
          onClick={onRemove}
          className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-500 shadow-sm hover:bg-red-100 hover:text-red-600"
        >
          <Trash2 className="size-3" strokeWidth={2} />
        </button>
      ) : null}
    </div>
  );
};

export default AvatarEditor;
