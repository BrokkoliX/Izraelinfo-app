import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTranslation } from "react-i18next";

import { HomeScreen } from "../../features/home/HomeScreen";
import { CategoriesScreen } from "../../features/categories/CategoriesScreen";
import { BookmarksScreen } from "../../features/bookmarks/BookmarksScreen";
import { SettingsScreen } from "../../features/settings/SettingsScreen";

export type TabsParamList = {
  Home: undefined;
  Categories: undefined;
  Bookmarks: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<TabsParamList>();

export function TabsNavigator() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: t("home") }} />
      <Tab.Screen name="Categories" component={CategoriesScreen} options={{ title: t("categories") }} />
      <Tab.Screen name="Bookmarks" component={BookmarksScreen} options={{ title: t("bookmarks") }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: t("settings") }} />
    </Tab.Navigator>
  );
}
