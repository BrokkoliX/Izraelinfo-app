import React from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { RootStackParamList } from "../../app/navigation/RootNavigator";
import { usePostsByCategory } from "./hooks";
import { stripHtml } from "../../core/utils/html";
import { theme } from "../../app/theme/theme";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export function CategoryFeedScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "CategoryFeed">>();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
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
        renderItem={({ item }) => {
          const title = stripHtml(item.title?.rendered ?? "");
          const excerpt = stripHtml(item.excerpt?.rendered ?? "");
          return (
            <Pressable
              onPress={() => nav.navigate("Article", { postId: item.id, title })}
              style={{
                padding: theme.spacing(2),
                backgroundColor: theme.colors.card,
                borderRadius: theme.radius.lg,
                marginBottom: theme.spacing(2),
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "700" }}>{title}</Text>
              <Text style={{ marginTop: 6, color: theme.colors.muted }}>{excerpt}</Text>
            </Pressable>
          );
        }}
        ListFooterComponent={q.isFetchingNextPage ? <ActivityIndicator /> : null}
      />
    </View>
  );
}
