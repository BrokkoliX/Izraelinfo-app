import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { wp, wpEndpoints } from "../../core/api/wpClient";
import type { WpCategory, WpPost } from "../../core/api/wpTypes";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await wp.get<WpCategory[]>(wpEndpoints.categories, {
        params: { per_page: 100, page: 1 },
      });
      return res.data;
    },
  });
}

export function usePostsByCategory(categoryId: number) {
  const PER_PAGE = 10;
  return useInfiniteQuery({
    queryKey: ["posts", "category", categoryId],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const res = await wp.get<WpPost[]>(wpEndpoints.posts, {
        params: { categories: categoryId, per_page: PER_PAGE, page: pageParam, _embed: 1 },
      });
      return res.data;
    },
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      !lastPage || lastPage.length < PER_PAGE ? undefined : (lastPageParam as number) + 1,
    enabled: !!categoryId,
  });
}
