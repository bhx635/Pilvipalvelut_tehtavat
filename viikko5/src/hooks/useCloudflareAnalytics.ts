import { useCallback } from "react";
import { getConsent } from "../components/ConsentBanner";

export function useCloudflareAnalytics() {
  const trackEvent = useCallback(
    (eventName: string, data?: Record<string, unknown>) => {
      if (getConsent() !== true) return;

      window._cfq ??= [];
      window._cfq.push([
        "trackEvent",
        {
          name: eventName,
          ...data,
          timestamp: new Date().toISOString(),
        },
      ]);
    },
    [],
  );

  return { trackEvent };
}
