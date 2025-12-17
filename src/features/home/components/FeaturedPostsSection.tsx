import React from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { theme } from "../../../app/theme/theme";
import { PostCard } from "../../../core/components/PostCard";
import type { WpPost } from "../../../core/api/wpTypes";

interface FeaturedPostsSectionProps {
  posts: WpPost[];
  isLoading: boolean;
  isError: boolean;
}

export function FeaturedPostsSection({ posts, isLoading, isError }: FeaturedPostsSectionProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <View style={{ height: 200, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (isError || !posts.length) {
    return (
      <View style={{ height: 200, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: theme.colors.muted, textAlign: "center" }}>
          {isError ? t("error") : t("noPosts")}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ marginBottom: theme.spacing(3) }}>
      <Text 
        style={{ 
          fontSize: 20, 
          fontWeight: "800", 
          color: theme.colors.text, 
          marginBottom: theme.spacing(2),
          paddingHorizontal: theme.spacing(2)
        }}
      >
        {t("featured")}
      </Text>
      <FlatList
        data={posts}
        renderItem={({ item }) => <PostCard post={item} variant="featured" />}
        keyExtractor={(item) => String(item.id)}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: theme.spacing(2) }}
      />
    </View>
  );
}