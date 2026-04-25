import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type Props = {
  value: string | number;
  label: string;
  color?: string;
};

export function StatChip({ value, label, color }: Props) {
  const colors = useColors();
  const chipColor = color ?? colors.primary;

  return (
    <View
      style={[
        styles.chip,
        {
          backgroundColor: chipColor + "14",
          borderRadius: 16,
        },
      ]}
    >
      <Text style={[styles.value, { color: chipColor }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
    minWidth: 72,
  },
  value: {
    fontSize: 22,
    fontFamily: "Nunito_700Bold",
  },
  label: {
    fontSize: 11,
    fontFamily: "Nunito_400Regular",
    marginTop: 1,
  },
});
