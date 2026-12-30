import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Address } from "viem";
import useProfile from "./useProfile";
import useArtistEditable from "./useArtistEditable";
import updateProfile from "@/lib/artists/updateProfile";
import { useAuthorizationProvider } from "@/providers/AuthorizationProvider";
import { uploadAvatarFile } from "@/lib/avatar/uploadAvatarFile";
import { toast } from "sonner";

const useArtistEdit = (
  artistProfile: ReturnType<typeof useProfile>,
  artistAddress: Address | undefined
) => {
  const {
    setSaving,
    username,
    bio,
    instagram,
    telegram,
    twitter,
    pendingAvatar,
    resetPendingAvatar,
    refetch,
  } = artistProfile;
  const { getAuthHeaders } = useAuthorizationProvider();
  const usernameRef = useRef(null) as any;
  const bioRef = useRef(null) as any;
  const statusRef = useRef(null) as any;
  const socialRef = useRef(null) as any;
  const avatarRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const { isEditable } = useArtistEditable(artistProfile.userId);

  const toggleEditing = () => setIsEditing(!isEditing);

  useEffect(() => {
    if (searchParams.get("editing") === "true" && isEditable) {
      setIsEditing(true);
    } else {
      setIsEditing(false);
    }
  }, [isEditable, searchParams, artistAddress]);

  useEffect(() => {
    if (!usernameRef.current || !bioRef.current || !statusRef.current || !socialRef.current) return;
    if (!isEditing) return;
    const handleMouseDown = async (e: MouseEvent) => {
      if (
        usernameRef.current.contains(e.target) ||
        bioRef.current.contains(e.target) ||
        statusRef.current.contains(e.target) ||
        socialRef.current.contains(e.target) ||
        avatarRef.current?.contains(e.target as Node)
      )
        return;
      setSaving(true);
      try {
        const avatar =
          pendingAvatar instanceof File ? await uploadAvatarFile(pendingAvatar) : pendingAvatar;
        await updateProfile({
          authHeaders: await getAuthHeaders(),
          username,
          bio,
          instagram,
          x: twitter,
          telegram,
          avatar: avatar ?? undefined,
        });
        if (avatar !== null) await refetch();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to update profile");
      } finally {
        setTimeout(() => {
          toggleEditing();
          setSaving(false);
          resetPendingAvatar();
        }, 500);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);

    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, [isEditing, twitter, instagram, telegram, bio, username, pendingAvatar]);

  return {
    usernameRef,
    bioRef,
    statusRef,
    socialRef,
    avatarRef,
    isEditable,
    isEditing,
    toggleEditing,
  };
};

export default useArtistEdit;
