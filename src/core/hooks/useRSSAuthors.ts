import { useQuery } from "@tanstack/react-query";
import { fetchRSSAuthors } from "../utils/rssParser";

/**
 * Hook to fetch author names from RSS feed
 * The RSS feed contains dc:creator tags with author names
 * that are not available via the REST API
 */
export function useRSSAuthors() {
  return useQuery({
    queryKey: ["rss-authors"],
    queryFn: fetchRSSAuthors,
    staleTime: 1000 * 60 * 60 * 2, // Cache for 2 hours (we fetch 10 pages, so cache longer)
    gcTime: 1000 * 60 * 60 * 4, // Keep in cache for 4 hours
    retry: 2,
  });
}

/**
 * Hook to get a specific author name by post ID from RSS data
 */
export function useAuthorFromRSS(postId: number | undefined) {
  const { data: authorMap } = useRSSAuthors();
  
  if (!postId || !authorMap) {
    return undefined;
  }
  
  return authorMap[postId];
}
