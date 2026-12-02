import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,
  dataCollection: { userInfo: false, cookies: false, httpBodies: [] },
  enhanceFetchErrorMessages: "report-only",
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,
  initialScope: {
    tags: { app: "web" },
  },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
