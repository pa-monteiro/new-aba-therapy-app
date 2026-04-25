import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import type { Patient } from "@/types";

type Props = {
  patient: Patient;
  index: number;
  sessionCount?: number;
};

const PHASE_COLORS: Record<string, string> = {
  acquisition: "#1a6fdb",
  fluency: "#0fc5a8",
  maintenance: "#10b981",
  generalization: "#f59e0b",
};

const INITIALS_COLORS = [
  "#1a6fdb",
  "#0fc5a8",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#0891b2",
];

export function PatientCard({ patient, index, sessionCount = 0 }: Props) {
  const colors = useColors();
  const router = useRouter();

  const translateX = useSharedValue(-30);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const delay = index * 60;
    translateX.value = withDelay(delay, withSpring(0, { damping: 16, stiffness: 110 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 300 }));
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const initials = patient.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const avatarColor = INITIALS_COLORS[index % INITIALS_COLORS.length];

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        activeOpacity={0.78}
        onPress={() => router.navigate({ pathname: "/patient/[id]", params: { id: patient.id } })}
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderRadius: colors.radius,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.row}>
          <View style={[styles.avatar, { backgroundColor: avatarColor + "22" }]}>
            <Text style={[styles.initials, { color: avatarColor }]}>{initials}</Text>
          </View>

          <View style={styles.content}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, { color: colors.foreground }]}>
                {patient.name}
              </Text>
              <Text style={[styles.age, { color: colors.mutedForeground }]}>
                {patient.age} anos
              </Text>
            </View>

            <Text
              style={[styles.diagnosis, { color: colors.mutedForeground }]}
              numberOfLines={1}
            >
              {patient.diagnosis}
            </Text>

            <View style={styles.tagsRow}>
              {patient.programs.slice(0, 2).map((prog) => (
                <View
                  key={prog.id}
                  style={[
                    styles.tag,
                    {
                      backgroundColor:
                        (PHASE_COLORS[prog.phase] ?? colors.primary) + "18",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.tagText,
                      { color: PHASE_COLORS[prog.phase] ?? colors.primary },
                    ]}
                    numberOfLines={1}
                  >
                    {prog.name}
                  </Text>
                </View>
              ))}
              {patient.programs.length > 2 && (
                <View
                  style={[styles.tag, { backgroundColor: colors.muted }]}
                >
                  <Text style={[styles.tagText, { color: colors.mutedForeground }]}>
                    +{patient.programs.length - 2}
                  </Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.meta}>
            <View
              style={[
                styles.sessionBadge,
                { backgroundColor: colors.secondary },
              ]}
            >
              <Feather name="activity" size={12} color={colors.primary} />
              <Text style={[styles.sessionCount, { color: colors.primary }]}>
                {sessionCount}
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 14,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontSize: 18,
    fontFamily: "Nunito_700Bold",
  },
  content: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
  },
  name: {
    fontSize: 16,
    fontFamily: "Nunito_700Bold",
  },
  age: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
  },
  diagnosis: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
  },
  tagsRow: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 10,
    fontFamily: "Nunito_600SemiBold",
    maxWidth: 90,
  },
  meta: {
    alignItems: "center",
    gap: 8,
  },
  sessionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  sessionCount: {
    fontSize: 12,
    fontFamily: "Nunito_700Bold",
  },
});
