"use client";

import * as Sentry from "@sentry/nextjs";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <main className="flex w-full grow flex-col items-center justify-center gap-6 px-5 py-20 text-center text-grey-moss-900">
      <h1 className="font-spectral-italic text-[40px] leading-[1.05] md:text-[56px]">
        Something went wrong
      </h1>
      <p className="max-w-[440px] font-spectral text-[16px] text-grey-moss-300 md:text-[18px]">
        We&apos;ve been notified. Please try again.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-grey-moss-900 px-5 py-2.5 font-archivo-medium text-sm text-white transition-colors hover:bg-black"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-grey-moss-100 bg-white/70 px-5 py-2.5 font-archivo-medium text-sm text-grey-moss-900 transition-colors hover:bg-white"
        >
          Back to timeline
        </Link>
      </div>
    </main>
  );
}
