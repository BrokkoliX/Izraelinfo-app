import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { TabsNavigator } from "./TabsNavigator";

export function RootNavigator() {
  return (
    <NavigationContainer>
      <TabsNavigator />
    </NavigationContainer>
  );
}
