import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "expo-image";
import { HomeScreen } from "../../features/home/HomeScreen";
import { ArticleScreen } from "../../features/article/ArticleScreen";
import { CategoryFeedScreen } from "../../features/categories/CategoryFeedScreen";

export type HomeStackParamList = {
  HomeMain: undefined;
  Article: { postId: number; title?: string };
  CategoryFeed: { categoryId: number; categoryName: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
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
        name="HomeMain" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Article" component={ArticleScreen} />
      <Stack.Screen name="CategoryFeed" component={CategoryFeedScreen} />
    </Stack.Navigator>
  );
}
