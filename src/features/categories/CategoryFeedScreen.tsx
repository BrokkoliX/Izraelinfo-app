import React from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import type { CategoriesStackParamList } from "../../app/navigation/CategoriesStack";
import { usePostsByCategory } from "./hooks";
import { PostCard } from "../../core/components/PostCard";
import { theme } from "../../app/theme/theme";

export function CategoryFeedScreen() {
  const { t } = useTranslation();
  const route = useRoute<RouteProp<CategoriesStackParamList, "CategoryFeed">>();
  const q = usePostsByCategory(route.params.categoryId);

  const posts = q.data?.pages.flat() ?? [];

  return (
    <View style={{ flex: 1, padding: theme.spacing(2), backgroundColor: theme.colors.bg }}>
      {q.isLoading ? <ActivityIndicator /> : null}

      <FlatList
        data={posts}
        keyExtractor={(p) => String(p.id)}
        onEndReached={() => q.fetchNextPage()}
        onEndReachedThreshold={0.4}
        renderItem={({ item }) => (
          <PostCard post={item} variant="list" showExcerpt />
        )}
        ListFooterComponent={q.isFetchingNextPage ? <ActivityIndicator /> : null}
      />
    </View>
  );
}
