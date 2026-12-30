'use client';

import { useEffect } from 'react';

// Sentry error monitoring (project jianyunyi/gv-uy-blog). Loaded lazily after
// hydration so it never blocks first paint; DSN is a public client key.
export default function SentryInit() {
  useEffect(() => {
    import('@sentry/browser').then((Sentry) => {
      Sentry.init({
        dsn: 'https://ee60f3a74bc03630a59fc498195fe1d8@o4512686107197440.ingest.us.sentry.io/4512689186144256',
        environment: 'production',
        tracesSampleRate: 0.1,
      });
    });
  }, []);
  return null;
}
