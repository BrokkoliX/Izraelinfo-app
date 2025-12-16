import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TabsNavigator } from "./TabsNavigator";
import { ArticleScreen } from "../../features/article/ArticleScreen";
import { CategoryFeedScreen } from "../../features/categories/CategoryFeedScreen";

export type RootStackParamList = {
  Tabs: undefined;
  Article: { postId: number; title?: string };
  CategoryFeed: { categoryId: number; categoryName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tabs" component={TabsNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name="CategoryFeed"
          component={CategoryFeedScreen}
          options={({ route }) => ({ title: route.params.categoryName })}
        />
        <Stack.Screen
          name="Article"
          component={ArticleScreen}
          options={({ route }) => ({ title: route.params.title ?? "Article" })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
