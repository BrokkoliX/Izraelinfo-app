import React from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { BookmarksStackParamList } from "../../app/navigation/BookmarksStack";
import { theme } from "../../app/theme/theme";
import { stripHtml } from "../../core/utils/html";
import { useAuthorFromRSS } from "../../core/hooks/useRSSAuthors";
import type { WpPost } from "../../core/api/wpTypes";

interface BookmarkItemProps {
  post: WpPost;
  onRemove: (postId: number) => void;
}

export function BookmarkItem({ post, onRemove }: BookmarkItemProps) {
  const { t } = useTranslation();
  const nav = useNavigation<NativeStackNavigationProp<BookmarksStackParamList>>();
  const author = useAuthorFromRSS(post.id);

  const img = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const title = stripHtml(post.title?.rendered ?? "");
  const excerpt = stripHtml(post.excerpt?.rendered ?? "");

  return (
    <Pressable
      onPress={() => nav.navigate("Article", { postId: post.id, title })}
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
          style={{
            height: 180,
            borderRadius: theme.radius.md,
            marginBottom: theme.spacing(1),
          }}
          contentFit="cover"
        />
      )}
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: theme.colors.text,
          marginBottom: 6,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: theme.colors.muted,
          marginBottom: author ? theme.spacing(0.5) : theme.spacing(1),
        }}
      >
        {excerpt}
      </Text>
      {author && (
        <Text
          style={{
            fontSize: 13,
            color: theme.colors.muted,
            fontStyle: "italic",
            marginBottom: theme.spacing(1),
          }}
        >
          {t("by")} {author}
        </Text>
      )}
      <Pressable
        onPress={() => onRemove(post.id)}
        style={{
          padding: 8,
          backgroundColor: theme.colors.danger,
          borderRadius: theme.radius.md,
          alignSelf: "flex-start",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 12 }}>
          {t("removeBookmark")}
        </Text>
      </Pressable>
    </Pressable>
  );
}
