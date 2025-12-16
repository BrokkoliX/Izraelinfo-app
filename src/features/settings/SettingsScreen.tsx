import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useTranslation } from "react-i18next";
import i18n from "../../app/i18n/i18n";
import { applyRtlIfNeeded } from "../../core/utils/rtl";
import { theme } from "../../app/theme/theme";

const langs: Array<{ code: "en" | "he" | "hu"; label: string }> = [
  { code: "hu", label: "Magyar" },
  { code: "he", label: "עברית" },
  { code: "en", label: "English" },
];

export function SettingsScreen() {
  const { t } = useTranslation();
  const [rtlChanged, setRtlChanged] = useState(false);

  return (
    <View style={{ flex: 1, padding: theme.spacing(2), backgroundColor: theme.colors.bg }}>
      <Text style={{ fontSize: 18, fontWeight: "800", marginBottom: theme.spacing(2) }}>
        {t("settings")}
      </Text>

      <Text style={{ marginBottom: theme.spacing(1), color: theme.colors.muted }}>
        {t("language")}
      </Text>

      <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
        {langs.map((l) => (
          <Pressable
            key={l.code}
            onPress={async () => {
              await i18n.changeLanguage(l.code);
              const changed = applyRtlIfNeeded(l.code);
              setRtlChanged(changed);
            }}
            style={{ padding: 10, borderRadius: 12, backgroundColor: theme.colors.card }}
          >
            <Text>{l.label}</Text>
          </Pressable>
        ))}
      </View>

      {rtlChanged ? (
        <Text style={{ marginTop: theme.spacing(2), color: theme.colors.danger }}>
          {t("rtlRestart")}
        </Text>
      ) : null}
    </View>
  );
}
