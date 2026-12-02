import * as Sentry from "@sentry/nextjs";

export const UPLOAD_ERROR_MESSAGE =
  "Your upload didn't go through. Please check your connection and try again.";

export type UploadErrorContext = {
  flow: "single" | "bulk";
  mimeType?: string;
  fileSize?: number;
  wallet?: string;
  username?: string | null;
};

export async function withUploadErrorMessage<T>(
  upload: () => Promise<T>,
  context: UploadErrorContext
): Promise<T> {
  try {
    return await upload();
  } catch (error) {
    console.error(error);
    Sentry.captureException(error, {
      tags: {
        area: "create-upload",
        flow: context.flow,
        mime_type: context.mimeType || "unknown",
        wallet: context.wallet,
        username: context.username || "none",
      },
      contexts: {
        upload: {
          fileSize: context.fileSize,
          online: typeof navigator === "undefined" ? undefined : navigator.onLine,
        },
      },
    });
    throw new Error(UPLOAD_ERROR_MESSAGE);
  }
}
