import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getAvatarFileError } from "@/lib/avatar/getAvatarFileError";

export const usePendingAvatar = () => {
  const [pendingAvatar, setPendingAvatar] = useState<File | "" | null>(null);

  const pendingAvatarPreview = useMemo(
    () => (pendingAvatar instanceof File ? URL.createObjectURL(pendingAvatar) : null),
    [pendingAvatar]
  );

  useEffect(() => {
    if (!pendingAvatarPreview) return;
    return () => URL.revokeObjectURL(pendingAvatarPreview);
  }, [pendingAvatarPreview]);

  const selectPendingAvatar = (file: File) => {
    const fileError = getAvatarFileError(file);
    if (fileError) {
      toast.error(fileError);
      return;
    }
    setPendingAvatar(file);
  };

  return {
    pendingAvatar,
    pendingAvatarPreview,
    selectPendingAvatar,
    removePendingAvatar: () => setPendingAvatar(""),
    resetPendingAvatar: () => setPendingAvatar(null),
  };
};
