import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { HomeStackParamList } from "../../../app/navigation/HomeStack";
import { theme } from "../../../app/theme/theme";
import { PostCard } from "../../../core/components/PostCard";
import type { WpPost, WpCategory } from "../../../core/api/wpTypes";

interface CategorySectionProps {
  category: WpCategory;
  posts: WpPost[];
  isLoading: boolean;
  isError: boolean;
}

export function CategorySection({ category, posts, isLoading, isError }: CategorySectionProps) {
  const { t } = useTranslation();
  const nav = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  const handleCategoryPress = () => {
    nav.navigate("CategoryFeed", { categoryId: category.id, categoryName: category.name });
  };

  if (isLoading) {
    return (
      <View style={{ marginBottom: theme.spacing(4), paddingHorizontal: theme.spacing(2) }}>
        <View style={{ 
          flexDirection: "row", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: theme.spacing(2)
        }}>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: "700", 
            color: theme.colors.text 
          }}>
            {category.name}
          </Text>
        </View>
        <View style={{ justifyContent: "center", alignItems: "center", padding: theme.spacing(2) }}>
          <ActivityIndicator size="small" />
        </View>
      </View>
    );
  }

  if (isError || !posts.length) {
    return (
      <View style={{ marginBottom: theme.spacing(4), paddingHorizontal: theme.spacing(2) }}>
        <View style={{ 
          flexDirection: "row", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: theme.spacing(2)
        }}>
          <Text style={{ 
            fontSize: 18, 
            fontWeight: "700", 
            color: theme.colors.text 
          }}>
            {category.name}
          </Text>
          <Pressable onPress={handleCategoryPress}>
            <Text style={{ 
              color: theme.colors.primary, 
              fontSize: 14,
              fontWeight: "600"
            }}>
              View All
            </Text>
          </Pressable>
        </View>
        <Text style={{ 
          color: theme.colors.muted, 
          textAlign: "center",
          fontSize: 14
        }}>
          No posts available
        </Text>
      </View>
    );
  }

  return (
    <View style={{ marginBottom: theme.spacing(4), paddingHorizontal: theme.spacing(2) }}>
      <View style={{ 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: theme.spacing(2)
      }}>
        <Text style={{ 
          fontSize: 18, 
          fontWeight: "700", 
          color: theme.colors.text 
        }}>
          {category.name}
        </Text>
        <Pressable onPress={handleCategoryPress}>
          <Text style={{ 
            color: theme.colors.primary, 
            fontSize: 14,
            fontWeight: "600"
          }}>
            View All
          </Text>
        </Pressable>
      </View>

      <View style={{ gap: theme.spacing(2) }}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} variant="list" showExcerpt />
        ))}
      </View>
    </View>
  );
}