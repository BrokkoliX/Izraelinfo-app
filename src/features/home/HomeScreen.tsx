import React from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useLatestPosts } from "./hooks";
import { stripHtml } from "../../core/utils/html";
import { Image } from "expo-image";
import { theme } from "../../app/theme/theme";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../app/navigation/RootNavigator";

export function HomeScreen() {
  const { t } = useTranslation();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const q = useLatestPosts();

  const posts = q.data?.pages.flat() ?? [];

  return (
    <View style={{ flex: 1, padding: theme.spacing(2), backgroundColor: theme.colors.bg }}>
      {q.isLoading ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => String(item.id)}
          onEndReached={() => q.fetchNextPage()}
          onEndReachedThreshold={0.4}
          refreshing={q.isRefetching}
          onRefresh={() => q.refetch()}
          renderItem={({ item }) => {
            const img = item._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
            const title = stripHtml(item.title?.rendered ?? "");
            const excerpt = stripHtml(item.excerpt?.rendered ?? "");

            return (
              <Pressable
                onPress={() => nav.navigate("Article", { postId: item.id, title })}
                style={{
                  backgroundColor: theme.colors.card,
                  borderRadius: theme.radius.lg,
                  padding: theme.spacing(2),
                  marginBottom: theme.spacing(2),
                }}
              >
                {!!img && (
                  <Image
                    source={{ uri: img }}
                    style={{ height: 180, borderRadius: theme.radius.md, marginBottom: theme.spacing(1) }}
                    contentFit="cover"
                  />
                )}
                <Text style={{ fontSize: 18, fontWeight: "700", color: theme.colors.text, marginBottom: 6 }}>
                  {title}
                </Text>
                <Text style={{ fontSize: 14, color: theme.colors.muted }}>{excerpt}</Text>
              </Pressable>
            );
          }}
          ListFooterComponent={q.isFetchingNextPage ? <ActivityIndicator /> : null}
        />
      )}
      {q.isError ? (
        <Text style={{ color: theme.colors.danger, paddingTop: 12 }}>
          {t("error")}
        </Text>
      ) : null}
    </View>
  );
}
