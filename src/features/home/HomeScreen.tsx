import React from "react";
import { ActivityIndicator, ScrollView, Text, View, RefreshControl } from "react-native";
import { useTranslation } from "react-i18next";
import { 
  useFeaturedPosts, 
  useLatest6Posts, 
  useTopLevelCategories, 
  useLatest3PostsByCategory 
} from "./hooks";
import { theme } from "../../app/theme/theme";
import { FeaturedPostsSection } from "./components/FeaturedPostsSection";
import { LatestPostsSection } from "./components/LatestPostsSection";
import { CategorySection } from "./components/CategorySection";
import { useRSSAuthors } from "../../core/hooks/useRSSAuthors";
import type { WpCategory } from "../../core/api/wpTypes";

export function HomeScreen() {
  const { t } = useTranslation();
  
  // Fetch RSS authors to populate cache for all posts
  useRSSAuthors();
  
  const featuredQuery = useFeaturedPosts();
  const latestQuery = useLatest6Posts();
  const categoriesQuery = useTopLevelCategories();

  // Get category post queries for each top-level category
  const categories = categoriesQuery.data ?? [];
  
  const handleRefresh = async () => {
    await Promise.all([
      featuredQuery.refetch(),
      latestQuery.refetch(),
      categoriesQuery.refetch(),
    ]);
  };

  const isRefreshing = featuredQuery.isFetching || latestQuery.isFetching || categoriesQuery.isFetching;
  const hasError = featuredQuery.isError || latestQuery.isError || categoriesQuery.isError;
  const isInitialLoading = 
    featuredQuery.isLoading || latestQuery.isLoading || categoriesQuery.isLoading;

  if (isInitialLoading) {
    return (
      <View style={{ 
        flex: 1, 
        backgroundColor: theme.colors.bg, 
        justifyContent: "center", 
        alignItems: "center" 
      }}>
        <ActivityIndicator size="large" />
        <Text style={{ 
          color: theme.colors.muted, 
          marginTop: theme.spacing(2),
          fontSize: 16
        }}>
          {t("loading")}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: theme.colors.bg }}
      refreshControl={
        <RefreshControl 
          refreshing={isRefreshing} 
          onRefresh={handleRefresh}
          tintColor={theme.colors.primary}
        />
      }
    >
      {/* Featured Posts Section */}
      <FeaturedPostsSection
        posts={featuredQuery.data ?? []}
        isLoading={featuredQuery.isLoading}
        isError={featuredQuery.isError}
      />

      {/* Latest Posts Section */}
      <LatestPostsSection
        posts={latestQuery.data ?? []}
        isLoading={latestQuery.isLoading}
        isError={latestQuery.isError}
      />

      {/* Category Sections */}
      {categories.map((category) => (
        <CategorySectionWrapper 
          key={category.id} 
          category={category} 
        />
      ))}

      {hasError && (
        <View style={{ padding: theme.spacing(2) }}>
          <Text style={{ 
            color: theme.colors.danger, 
            textAlign: "center",
            fontSize: 14 
          }}>
            {t("error")}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

// Wrapper component to handle individual category post fetching
function CategorySectionWrapper({ category }: { category: WpCategory }) {
  const categoryPostsQuery = useLatest3PostsByCategory(category.id);
  
  return (
    <CategorySection
      category={category}
      posts={categoryPostsQuery.data ?? []}
      isLoading={categoryPostsQuery.isLoading}
      isError={categoryPostsQuery.isError}
    />
  );
}
