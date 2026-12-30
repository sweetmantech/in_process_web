"use client";

import { Label } from "@/components/ui/label";
import { useUserProvider } from "@/providers/UserProvider";
import AvatarEditor from "@/components/ArtistPage/AvatarEditor";

const AccountAvatarField = ({ isSaving }: { isSaving: boolean }) => {
  const { displayedAvatarUrl, displayName, selectPendingAvatar, removePendingAvatar } =
    useUserProvider();

  return (
    <fieldset className="flex flex-col items-start gap-[5px]">
      <Label className="text-[10px] uppercase tracking-[0.1em] text-grey-moss-300">avatar</Label>
      <AvatarEditor
        avatarUrl={displayedAvatarUrl}
        name={displayName}
        isUploading={isSaving}
        onSelect={selectPendingAvatar}
        onRemove={removePendingAvatar}
      />
    </fieldset>
  );
};

export default AccountAvatarField;
