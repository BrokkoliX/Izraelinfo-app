import React, { useMemo, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useCategories } from "./hooks";
import { theme } from "../../app/theme/theme";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { CategoriesStackParamList } from "../../app/navigation/CategoriesStack";

export function CategoriesScreen() {
  const { t } = useTranslation();
  const nav = useNavigation<NativeStackNavigationProp<CategoriesStackParamList>>();
  const q = useCategories();
  const [filter, setFilter] = useState("");

  const items = useMemo(() => {
    const all = q.data ?? [];
    const f = filter.trim().toLowerCase();
    if (!f) return all;
    return all.filter((c) => c.name.toLowerCase().includes(f));
  }, [q.data, filter]);

  return (
    <View style={{ flex: 1, padding: theme.spacing(2), backgroundColor: theme.colors.bg }}>
      <TextInput
        value={filter}
        onChangeText={setFilter}
        placeholder={t("filterCategories")}
        style={{
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
          padding: theme.spacing(1.5),
          marginBottom: theme.spacing(2),
        }}
      />

      <FlatList
        data={items}
        keyExtractor={(c) => String(c.id)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => nav.navigate("CategoryFeed", { categoryId: item.id, categoryName: item.name })}
            style={{
              padding: theme.spacing(2),
              backgroundColor: theme.colors.card,
              borderRadius: theme.radius.lg,
              marginBottom: theme.spacing(1.5),
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "700", color: theme.colors.text }}>
              {item.name}
            </Text>
            <Text style={{ color: theme.colors.muted, marginTop: 4 }}>
              {item.count} {t("posts")}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
