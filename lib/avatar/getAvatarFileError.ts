import { AVATAR_ACCEPT, AVATAR_MAX_BYTES } from "./avatarConsts";

export const getAvatarFileError = (file: File): string | null => {
  if (!AVATAR_ACCEPT.includes(file.type)) return "Avatar must be a JPG, PNG or WebP image";
  if (file.size > AVATAR_MAX_BYTES) return "Avatar must be 5MB or smaller";
  return null;
};
