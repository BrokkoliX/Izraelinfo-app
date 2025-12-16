import React from "react";
import "./src/app/i18n/i18n";
import { RootNavigator } from "./src/app/navigation/RootNavigator";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient, setupPersistence } from "./src/core/cache/queryClient";

setupPersistence();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RootNavigator />
    </QueryClientProvider>
  );
}
