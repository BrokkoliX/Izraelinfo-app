import { useInfiniteQuery } from "@tanstack/react-query";
import { wp, wpEndpoints } from "../../core/api/wpClient";
import type { WpPost } from "../../core/api/wpTypes";

const PER_PAGE = 10;

export function useLatestPosts() {
  return useInfiniteQuery({
    queryKey: ["posts", "latest"],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const res = await wp.get<WpPost[]>(wpEndpoints.posts, {
        params: { per_page: PER_PAGE, page: pageParam, _embed: 1 },
      });
      return res.data;
    },
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      if (!lastPage || lastPage.length < PER_PAGE) return undefined;
      return (lastPageParam as number) + 1;
    },
  });
}
