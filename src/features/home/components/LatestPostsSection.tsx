import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { theme } from "../../../app/theme/theme";
import { PostCard } from "../../../core/components/PostCard";
import type { WpPost } from "../../../core/api/wpTypes";

interface LatestPostsSectionProps {
  posts: WpPost[];
  isLoading: boolean;
  isError: boolean;
}

export function LatestPostsSection({ posts, isLoading, isError }: LatestPostsSectionProps) {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <View style={{ justifyContent: "center", alignItems: "center", padding: theme.spacing(4) }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ padding: theme.spacing(2) }}>
        <Text style={{ color: theme.colors.danger, textAlign: "center" }}>
          {t("error")}
        </Text>
      </View>
    );
  }

  if (!posts.length) {
    return (
      <View style={{ padding: theme.spacing(2) }}>
        <Text style={{ color: theme.colors.muted, textAlign: "center" }}>
          {t("noPosts")}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ marginBottom: theme.spacing(4) }}>
      <Text 
        style={{ 
          fontSize: 20, 
          fontWeight: "800", 
          color: theme.colors.text, 
          marginBottom: theme.spacing(2),
          paddingHorizontal: theme.spacing(2)
        }}
      >
        {t("latestPosts")}
      </Text>
      <View style={{ paddingHorizontal: theme.spacing(2) }}>
        {posts.map((item) => (
          <PostCard key={item.id} post={item} variant="list" showExcerpt />
        ))}
      </View>
    </View>
  );
}