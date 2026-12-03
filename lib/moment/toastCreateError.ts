import * as Sentry from "@sentry/nextjs";
import { toast } from "sonner";
import CreatePendingError from "./CreatePendingError";
import type { CreateRequestDetail } from "./CreateRequestError";
import { UPLOAD_ERROR_MESSAGE } from "@/lib/metadata/withUploadErrorMessage";

const RESPONSE_BODY_LIMIT = 2000;

export type CreateErrorContext = {
  flow: "single" | "bulk";
  wallet?: string;
  username?: string | null;
};

interface ToastCreateErrorParams {
  error: unknown;
  pendingMessage: string;
  errorMessage: string;
  context: CreateErrorContext;
  onVisitTimeline?: () => void;
}

const captureCreateError = (error: unknown, pending: boolean, context: CreateErrorContext) => {
  const detail = (error as { detail?: CreateRequestDetail })?.detail;
  Sentry.captureException(error, {
    level: pending ? "warning" : "error",
    tags: {
      area: pending ? "create-pending" : "create",
      flow: context.flow,
      wallet: context.wallet,
      username: context.username || "none",
      endpoint: detail?.endpoint,
      status: detail?.status ? String(detail.status) : undefined,
    },
    contexts: {
      create: {
        endpoint: detail?.endpoint,
        status: detail?.status,
        reason: detail?.reason,
        responseBody: detail?.responseBody?.slice(0, RESPONSE_BODY_LIMIT),
        online: typeof navigator === "undefined" ? undefined : navigator.onLine,
      },
    },
  });
};

export function toastCreateError({
  error,
  pendingMessage,
  errorMessage,
  context,
  onVisitTimeline,
}: ToastCreateErrorParams) {
  if (error instanceof Error && error.message === UPLOAD_ERROR_MESSAGE) {
    toast.error(UPLOAD_ERROR_MESSAGE);
    return;
  }

  const pending = error instanceof CreatePendingError;
  captureCreateError(error, pending, context);

  if (pending) {
    toast.warning(pendingMessage, {
      duration: Infinity,
      action: onVisitTimeline ? { label: "Visit timeline", onClick: onVisitTimeline } : undefined,
    });
    return;
  }
  toast.error(errorMessage);
}
