import React, { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import type { HomeStackParamList } from "../../app/navigation/HomeStack";
import { useQuery } from "@tanstack/react-query";
import { wp, wpEndpoints } from "../../core/api/wpClient";
import type { WpPost } from "../../core/api/wpTypes";
import RenderHTML from "react-native-render-html";
import * as Linking from "expo-linking";
import { theme } from "../../app/theme/theme";
import { removeScripts, stripHtml } from "../../core/utils/html";
import { toggleBookmark } from "../../core/storage/bookmarks";
import { useAuthorFromRSS } from "../../core/hooks/useRSSAuthors";

export function ArticleScreen() {
  const { t } = useTranslation();
  const route = useRoute<RouteProp<HomeStackParamList, "Article">>();
  const { width } = useWindowDimensions();
  const [bookmarkStatus, setBookmarkStatus] = useState<"idle" | "saved">("idle");

  const q = useQuery({
    queryKey: ["post", route.params.postId],
    queryFn: async () => {
      const res = await wp.get<WpPost>(`${wpEndpoints.posts}/${route.params.postId}`, { params: { _embed: 1 } });
      return res.data;
    },
  });

  const title = stripHtml(q.data?.title?.rendered ?? "");
  const author = useAuthorFromRSS(q.data?.id) ?? "";
  const html = useMemo(() => removeScripts(q.data?.content?.rendered ?? ""), [q.data?.content?.rendered]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.bg }} contentContainerStyle={{ padding: theme.spacing(2) }}>
      {q.isLoading ? <ActivityIndicator /> : null}

      {!!title && (
        <Text style={{ fontSize: 22, fontWeight: "800", color: theme.colors.text, marginBottom: theme.spacing(1) }}>
          {title}
        </Text>
      )}

      {author && (
        <Text style={{ 
          fontSize: 14, 
          color: theme.colors.muted, 
          fontStyle: "italic",
          marginBottom: theme.spacing(2)
        }}>
          {t("by")} {author}
        </Text>
      )}

      <View style={{ flexDirection: "row", gap: 12, marginBottom: theme.spacing(2) }}>
        <Pressable
          onPress={async () => {
            if (q.data?.link) await Linking.openURL(q.data.link);
          }}
          style={{ padding: 10, borderRadius: 12, backgroundColor: theme.colors.card }}
        >
          <Text>Open in browser</Text>
        </Pressable>

        <Pressable
          onPress={async () => {
            const ids = await toggleBookmark(route.params.postId);
            setBookmarkStatus(ids.includes(route.params.postId) ? "saved" : "idle");
          }}
          style={{ padding: 10, borderRadius: 12, backgroundColor: theme.colors.card }}
        >
          <Text>{bookmarkStatus === "saved" ? "Bookmarked" : "Bookmark"}</Text>
        </Pressable>
      </View>

      {q.data ? (
        <RenderHTML
          contentWidth={width}
          source={{ html }}
          baseStyle={{ color: theme.colors.text, lineHeight: 22, fontSize: 16 }}
        />
      ) : q.isError ? (
        <Text style={{ color: theme.colors.danger }}>Failed to load article.</Text>
      ) : null}
    </ScrollView>
  );
}
