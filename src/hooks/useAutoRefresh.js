import { useEffect, useRef } from "react";

/**
 * Silently refreshes data in the background while the tab is visible
 * and immediately when the user returns to the browser tab/window.
 *
 * @param {(silent?: boolean) => void | Promise<void>} refreshFn
 * @param {object} [options]
 * @param {number} [options.intervalMs=15000] Polling interval in milliseconds
 * @param {boolean} [options.enabled=true] Whether auto-refresh is active
 * @param {boolean} [options.refreshOnFocus=true] Refresh on tab visibility / window focus
 * @param {number} [options.minGapMs=2000] Minimum gap between focus-triggered refreshes
 */
export default function useAutoRefresh(
  refreshFn,
  {
    intervalMs = 15000,
    enabled = true,
    refreshOnFocus = true,
    minGapMs = 2000,
  } = {}
) {
  const fnRef = useRef(refreshFn);
  const lastRunRef = useRef(0);

  useEffect(() => {
    fnRef.current = refreshFn;
  }, [refreshFn]);

  useEffect(() => {
    if (!enabled) return undefined;

    const runSilent = () => {
      const now = Date.now();
      if (now - lastRunRef.current < minGapMs) return;
      lastRunRef.current = now;
      Promise.resolve(fnRef.current?.(true)).catch(() => {});
    };

    const intervalId =
      intervalMs > 0
        ? setInterval(() => {
            if (document.visibilityState === "visible") {
              runSilent();
            }
          }, intervalMs)
        : null;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        runSilent();
      }
    };

    const handleFocus = () => {
      runSilent();
    };

    if (refreshOnFocus) {
      document.addEventListener("visibilitychange", handleVisibilityChange);
      window.addEventListener("focus", handleFocus);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (refreshOnFocus) {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        window.removeEventListener("focus", handleFocus);
      }
    };
  }, [enabled, intervalMs, refreshOnFocus, minGapMs]);
}
