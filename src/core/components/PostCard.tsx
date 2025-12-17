import React from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "../../app/navigation/HomeStack";
import { theme } from "../../app/theme/theme";
import { stripHtml } from "../utils/html";
import { useAuthorFromRSS } from "../hooks/useRSSAuthors";
import type { WpPost } from "../api/wpTypes";

interface PostCardProps {
  post: WpPost;
  variant?: "featured" | "list";
  showExcerpt?: boolean;
}

export function PostCard({ post, variant = "list", showExcerpt = false }: PostCardProps) {
  const { t } = useTranslation();
  const nav = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const author = useAuthorFromRSS(post.id);

  const img = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const title = stripHtml(post.title?.rendered ?? "");
  const excerpt = stripHtml(post.excerpt?.rendered ?? "");

  if (variant === "featured") {
    return (
      <Pressable
        onPress={() => nav.navigate("Article", { postId: post.id, title })}
        style={{
          width: 280,
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius.lg,
          marginRight: theme.spacing(2),
          overflow: "hidden",
        }}
      >
        {img && (
          <Image
            source={{ uri: img }}
            style={{
              width: "100%",
              height: 160,
              backgroundColor: theme.colors.muted + "20",
            }}
            contentFit="cover"
          />
        )}
        <View style={{ padding: theme.spacing(2) }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: theme.colors.text,
              lineHeight: 22,
            }}
            numberOfLines={2}
          >
            {title}
          </Text>
          {author && (
            <Text
              style={{
                fontSize: 12,
                color: theme.colors.muted,
                marginTop: theme.spacing(0.5),
              }}
            >
              {t("by")} {author}
            </Text>
          )}
        </View>
      </Pressable>
    );
  }

  // List variant
  return (
    <Pressable
      onPress={() => nav.navigate("Article", { postId: post.id, title })}
      style={{
        flexDirection: "row",
        backgroundColor: theme.colors.card,
        borderRadius: theme.radius.md,
        marginBottom: theme.spacing(2),
        overflow: "hidden",
      }}
    >
      {img && (
        <Image
          source={{ uri: img }}
          style={{
            width: 100,
            height: 100,
            backgroundColor: theme.colors.muted + "20",
          }}
          contentFit="cover"
        />
      )}
      <View style={{ flex: 1, padding: theme.spacing(2), justifyContent: "center" }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: theme.colors.text,
            lineHeight: 22,
          }}
          numberOfLines={2}
        >
          {title}
        </Text>
        {showExcerpt && excerpt && (
          <Text
            style={{
              fontSize: 14,
              color: theme.colors.muted,
              marginTop: theme.spacing(0.5),
            }}
            numberOfLines={2}
          >
            {excerpt}
          </Text>
        )}
        {author && (
          <Text
            style={{
              fontSize: 12,
              color: theme.colors.muted,
              marginTop: theme.spacing(0.5),
            }}
          >
            {t("by")} {author}
          </Text>
        )}
      </View>
    </Pressable>
  );
}
