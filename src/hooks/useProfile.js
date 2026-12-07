import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../api/profile.api";
import { queryKeys } from "../api/queryKeys";

/**
 * Fetches and caches the authenticated user's profile across the app.
 * A 404 (profile not created yet) resolves cleanly to `null`.
 */
export function useProfile(options = {}) {
  const hasToken = !!localStorage.getItem("token");

  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: async ({ signal }) => {
      try {
        const res = await getProfile(signal);
        return res.data ?? null;
      } catch (err) {
        if (err?.response?.status === 404) {
          return null;
        }
        throw err;
      }
    },
    enabled: hasToken && (options.enabled ?? true),
    staleTime: 5 * 60 * 1000,
    ...options,
  });
}
