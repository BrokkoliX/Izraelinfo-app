import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { wp, wpEndpoints } from "../../core/api/wpClient";
import type { WpPost, WpCategory } from "../../core/api/wpTypes";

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

// Hook for featured/kiemelt posts (top 5)
export function useFeaturedPosts() {
  return useQuery({
    queryKey: ["posts", "featured"],
    queryFn: async () => {
      const res = await wp.get<WpPost[]>(wpEndpoints.posts, {
        params: { 
          per_page: 5, 
          sticky: true, 
          _embed: 1 
        },
      });
      return res.data;
    },
  });
}

// Hook for latest 6 posts from any category
export function useLatest6Posts() {
  return useQuery({
    queryKey: ["posts", "latest6"],
    queryFn: async () => {
      const res = await wp.get<WpPost[]>(wpEndpoints.posts, {
        params: { 
          per_page: 6, 
          page: 1,
          _embed: 1 
        },
      });
      return res.data;
    },
  });
}

// Hook for top-level categories (parent = 0)
export function useTopLevelCategories() {
  return useQuery({
    queryKey: ["categories", "toplevel"],
    queryFn: async () => {
      const res = await wp.get<WpCategory[]>(wpEndpoints.categories, {
        params: { 
          per_page: 100, 
          parent: 0,
          hide_empty: true 
        },
      });
      return res.data;
    },
  });
}

// Hook for latest 3 posts from a specific category
export function useLatest3PostsByCategory(categoryId: number) {
  return useQuery({
    queryKey: ["posts", "category", categoryId, "latest3"],
    queryFn: async () => {
      const res = await wp.get<WpPost[]>(wpEndpoints.posts, {
        params: { 
          categories: categoryId, 
          per_page: 3, 
          page: 1,
          _embed: 1 
        },
      });
      return res.data;
    },
    enabled: !!categoryId,
  });
}
