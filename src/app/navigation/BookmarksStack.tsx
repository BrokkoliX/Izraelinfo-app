import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Image } from "expo-image";
import { BookmarksScreen } from "../../features/bookmarks/BookmarksScreen";
import { ArticleScreen } from "../../features/article/ArticleScreen";

export type BookmarksStackParamList = {
  BookmarksMain: undefined;
  Article: { postId: number; title?: string };
};

const Stack = createNativeStackNavigator<BookmarksStackParamList>();

export function BookmarksStack() {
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
        name="BookmarksMain" 
        component={BookmarksScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Article" component={ArticleScreen} />
    </Stack.Navigator>
  );
}
