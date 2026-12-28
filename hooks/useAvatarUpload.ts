import { useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { useProfileProvider } from "@/providers/ProfileProvider";
import { useAuthorizationProvider } from "@/providers/AuthorizationProvider";
import updateProfile from "@/lib/artists/updateProfile";
import { uploadToSupabase } from "@/lib/supabase/storage/uploadToSupabase";
import { uploadUrlToArweave } from "@/lib/arweave/uploadUrlToArweave";
import { resizeAvatarImage } from "@/lib/avatar/resizeAvatarImage";
import { AVATAR_ACCEPT, AVATAR_MAX_BYTES } from "@/lib/avatar/avatarConsts";

export const useAvatarUpload = () => {
  const { refetch, username, bio, instagram, telegram, twitter } = useProfileProvider();
  const { getAuthHeaders } = useAuthorizationProvider();
  const [isUploading, setIsUploading] = useState(false);

  const saveAvatar = async (avatar: string) => {
    await updateProfile({
      authHeaders: await getAuthHeaders(),
      username,
      bio,
      instagram,
      x: twitter,
      telegram,
      avatar,
    });
    await refetch();
  };

  const run = async (task: () => Promise<void>) => {
    setIsUploading(true);
    try {
      await task();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update avatar");
    } finally {
      setIsUploading(false);
    }
  };

  const uploadAvatar = (file: File) => {
    if (!AVATAR_ACCEPT.includes(file.type)) {
      toast.error("Avatar must be a JPG, PNG or WebP image");
      return;
    }
    if (file.size > AVATAR_MAX_BYTES) {
      toast.error("Avatar must be 5MB or smaller");
      return;
    }
    return run(async () => {
      const resized = await resizeAvatarImage(file);
      const supabaseUrl = await uploadToSupabase(resized);
      const arweaveUri = await uploadUrlToArweave(supabaseUrl, await getAuthHeaders());
      await saveAvatar(arweaveUri);
    });
  };

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (file) uploadAvatar(file);
  };

  const removeAvatar = () => run(() => saveAvatar(""));

  return { isUploading, onFileChange, removeAvatar };
};
