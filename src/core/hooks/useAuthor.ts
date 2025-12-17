import { useQuery } from "@tanstack/react-query";
import { wp, wpEndpoints } from "../api/wpClient";
import type { WpUser } from "../api/wpTypes";

/**
 * Hook to fetch author details from WordPress users endpoint
 * @param authorId - The WordPress user/author ID
 * @param enabled - Whether the query should run (default: true if authorId exists)
 */
export function useAuthor(authorId: number | undefined, enabled = false) {
  return useQuery({
    queryKey: ["user", authorId],
    queryFn: async () => {
      if (!authorId) throw new Error("Author ID is required");
      const res = await wp.get<WpUser>(`${wpEndpoints.users}/${authorId}`);
      return res.data;
    },
    // Disabled by default because izraelinfo.com has restricted the users endpoint
    // Enable this if the WordPress site makes user data publicly accessible
    enabled: enabled && !!authorId,
    staleTime: 1000 * 60 * 60 * 24, // Cache for 24 hours (authors don't change often)
    retry: false, // Don't retry since we know the endpoint is restricted
  });
}
