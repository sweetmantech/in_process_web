"use client";

import { useProfileProvider } from "@/providers/ProfileProvider";
import AvatarEditor from "./AvatarEditor";

const ProfileAvatarEditor = () => {
  const {
    displayedAvatarUrl,
    displayName,
    avatarRef,
    saving,
    selectPendingAvatar,
    removePendingAvatar,
  } = useProfileProvider();

  return (
    <AvatarEditor
      avatarUrl={displayedAvatarUrl}
      name={displayName}
      isUploading={saving}
      onSelect={selectPendingAvatar}
      onRemove={removePendingAvatar}
      containerRef={avatarRef}
    />
  );
};

export default ProfileAvatarEditor;
