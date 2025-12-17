import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "expo-image";
import { CategoriesScreen } from "../../features/categories/CategoriesScreen";
import { CategoryFeedScreen } from "../../features/categories/CategoryFeedScreen";
import { ArticleScreen } from "../../features/article/ArticleScreen";

export type CategoriesStackParamList = {
  CategoriesMain: undefined;
  CategoryFeed: { categoryId: number; categoryName: string };
  Article: { postId: number; title?: string };
};

const Stack = createNativeStackNavigator<CategoriesStackParamList>();

export function CategoriesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitle: () => (
          <Image
            source={require("../../../assets/izraelinfo-logo.png")}
            style={{ width: 120, height: 40 }}
            contentFit="contain"
          />
        ),
      }}
    >
      <Stack.Screen 
        name="CategoriesMain" 
        component={CategoriesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="CategoryFeed" component={CategoryFeedScreen} />
      <Stack.Screen name="Article" component={ArticleScreen} />
    </Stack.Navigator>
  );
}
