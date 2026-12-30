import { uploadToSupabase } from "@/lib/supabase/storage/uploadToSupabase";
import { resizeAvatarImage } from "./resizeAvatarImage";

export const uploadAvatarFile = async (file: File): Promise<string> =>
  uploadToSupabase(await resizeAvatarImage(file));
