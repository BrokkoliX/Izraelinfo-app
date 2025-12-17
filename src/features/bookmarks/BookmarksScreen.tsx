import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import { getBookmarks, toggleBookmark } from "../../core/storage/bookmarks";
import { theme } from "../../app/theme/theme";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BookmarksStackParamList } from "../../app/navigation/BookmarksStack";
import { useQueries } from "@tanstack/react-query";
import { wp, wpEndpoints } from "../../core/api/wpClient";
import type { WpPost } from "../../core/api/wpTypes";
import { BookmarkItem } from "./BookmarkItem";
import { useTranslation } from "react-i18next";

export function BookmarksScreen() {
  const { t } = useTranslation();
  const nav = useNavigation<NativeStackNavigationProp<BookmarksStackParamList>>();
  const [bookmarkIds, setBookmarkIds] = useState<number[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadBookmarks = useCallback(async () => {
    const ids = await getBookmarks();
    setBookmarkIds(ids);
  }, []);

  // Reload bookmarks when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [loadBookmarks])
  );

  // Fetch post data for all bookmarked IDs
  const postQueries = useQueries({
    queries: bookmarkIds.map((id) => ({
      queryKey: ["post", id],
      queryFn: async () => {
        const res = await wp.get<WpPost>(`${wpEndpoints.posts}/${id}`, { params: { _embed: 1 } });
        return res.data;
      },
      enabled: bookmarkIds.length > 0,
    })),
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadBookmarks();
    // Refetch all post queries
    await Promise.all(postQueries.map((q) => q.refetch()));
    setRefreshing(false);
  };

  const handleRemoveBookmark = async (postId: number) => {
    await toggleBookmark(postId);
    setBookmarkIds((prev) => prev.filter((id) => id !== postId));
  };

  const isLoading = postQueries.some((q) => q.isLoading);
  const posts = postQueries.map((q) => q.data).filter((p): p is WpPost => p !== undefined);

  return (
    <View style={{ flex: 1, padding: theme.spacing(2), backgroundColor: theme.colors.bg }}>
      {isLoading && bookmarkIds.length > 0 ? (
        <ActivityIndicator style={{ marginTop: theme.spacing(2) }} />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => String(item.id)}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          renderItem={({ item }) => (
            <BookmarkItem post={item} onRemove={handleRemoveBookmark} />
          )}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: theme.spacing(4) }}>
              <Text style={{ fontSize: 18, fontWeight: "700", color: theme.colors.text, marginBottom: theme.spacing(1) }}>
                {t("noBookmarks")}
              </Text>
              <Text style={{ color: theme.colors.muted, textAlign: "center" }}>
                {t("noBookmarksDesc")}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
