import { useEffect, useMemo, useState } from "react";
import { useArtistProfile } from "./useArtistProfile";
import { Address } from "viem";
import truncateAddress from "@/lib/utils/truncateAddress";
import { getFetchableUrl } from "@/lib/protocolSdk/ipfs/gateway";
import { usePendingAvatar } from "./usePendingAvatar";

const useProfile = (artistAddress?: Address) => {
  const { data, isLoading, refetch } = useArtistProfile(artistAddress);
  const [username, setUserName] = useState<string>(data?.username || "");
  const [handle, setHandle] = useState<string>(data?.handle || "");
  const [bio, setBio] = useState<string>(data?.bio || "");
  const [saving, setSaving] = useState<boolean>(false);
  const [twitter, setTwitter] = useState<string>(data?.x || "");
  const [instagram, setInstagram] = useState<string>(data?.instagram || "");
  const [telegram, setTelegram] = useState(data?.telegram || "");
  const [phoneNumber, setPhoneNumber] = useState<string>(data?.phone?.phone_number ?? "");
  const [phoneVerified, setPhoneVerified] = useState<boolean>(data?.phone?.verified ?? false);
  const pendingAvatarState = usePendingAvatar();
  const { pendingAvatar, pendingAvatarPreview, resetPendingAvatar } = pendingAvatarState;
  const avatarUrl = getFetchableUrl(data?.avatar);
  const displayedAvatarUrl = pendingAvatar === "" ? null : pendingAvatarPreview || avatarUrl;

  useEffect(() => {
    if (data) {
      setUserName(data.username || "");
      setHandle(data.handle || "");
      setBio(data.bio || "");
      setTwitter(data.x || "");
      setTelegram(data.telegram || "");
      setInstagram(data.instagram || "");
      setPhoneNumber(data.phone?.phone_number ?? "");
      setPhoneVerified(data.phone?.verified ?? false);
    }
  }, [data, artistAddress]);

  const displayName = useMemo(
    () => username || truncateAddress(artistAddress as string),
    [username, artistAddress]
  );

  const isDirty = useMemo(() => {
    if (!data) return false;
    return (
      username !== (data.username || "") ||
      handle !== (data.handle || "") ||
      bio !== (data.bio || "") ||
      twitter !== (data.x || "") ||
      instagram !== (data.instagram || "") ||
      telegram !== (data.telegram || "") ||
      pendingAvatar !== null
    );
  }, [data, username, handle, bio, twitter, instagram, telegram, pendingAvatar]);

  const discard = () => {
    if (!data) return;
    setUserName(data.username || "");
    setHandle(data.handle || "");
    setBio(data.bio || "");
    setTwitter(data.x || "");
    setInstagram(data.instagram || "");
    setTelegram(data.telegram || "");
    resetPendingAvatar();
  };

  return {
    userId: data?.id,
    avatarUrl,
    displayedAvatarUrl,
    ...pendingAvatarState,
    displayName,
    username,
    setUserName,
    handle,
    setHandle,
    bio,
    setBio,
    isLoading,
    saving,
    setSaving,
    twitter,
    telegram,
    instagram,
    setTwitter,
    setTelegram,
    setInstagram,
    refetch,
    phoneNumber,
    phoneVerified,
    setPhoneVerified,
    isDirty,
    discard,
  };
};

export default useProfile;
