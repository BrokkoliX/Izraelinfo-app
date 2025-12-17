import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTranslation } from "react-i18next";
import { Image } from "expo-image";

import { HomeStack } from "./HomeStack";
import { CategoriesStack } from "./CategoriesStack";
import { BookmarksStack } from "./BookmarksStack";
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
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: true,
        headerTitle: () => (
          <Image
            source={require("../../../assets/izraelinfo-logo.png")}
            style={{ width: 120, height: 40 }}
            contentFit="contain"
          />
        ),
      }}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Categories" component={CategoriesStack} />
      <Tab.Screen name="Bookmarks" component={BookmarksStack} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: true }} />
    </Tab.Navigator>
  );
}
