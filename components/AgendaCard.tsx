import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import type { Appointment } from "@/types";

type Props = {
  appointment: Appointment;
  index: number;
};

const STATUS_CONFIG = {
  scheduled: { label: "Agendada", color: "#1a6fdb" },
  "in-progress": { label: "Em andamento", color: "#0fc5a8" },
  completed: { label: "Concluída", color: "#10b981" },
  cancelled: { label: "Cancelada", color: "#ef4444" },
};

export function AgendaCard({ appointment, index }: Props) {
  const colors = useColors();
  const router = useRouter();

  const translateY = useSharedValue(40);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.96);

  useEffect(() => {
    const delay = index * 80;
    translateY.value = withDelay(delay, withSpring(0, { damping: 18, stiffness: 120 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 350 }));
    scale.value = withDelay(delay, withSpring(1, { damping: 20 }));
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  const status = STATUS_CONFIG[appointment.status];
  const isCompleted = appointment.status === "completed";
  const isInProgress = appointment.status === "in-progress";

  const handlePress = () => {
    if (appointment.status !== "cancelled" && appointment.status !== "completed") {
      router.navigate({ pathname: "/session/[id]", params: { id: appointment.id } });
    }
  };

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={handlePress}
        disabled={isCompleted || appointment.status === "cancelled"}
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderRadius: colors.radius,
            borderColor: isInProgress ? colors.accent : colors.border,
            borderWidth: isInProgress ? 1.5 : 1,
            opacity: isCompleted ? 0.65 : 1,
          },
        ]}
      >
        {isInProgress && (
          <View
            style={[styles.activePill, { backgroundColor: colors.accent + "18" }]}
          >
            <View style={[styles.activeDot, { backgroundColor: colors.accent }]} />
            <Text style={[styles.activeText, { color: colors.accent }]}>Ativa</Text>
          </View>
        )}

        <View style={styles.row}>
          <View
            style={[
              styles.timeBox,
              {
                backgroundColor: isInProgress ? colors.accent + "15" : colors.secondary,
                borderRadius: 12,
              },
            ]}
          >
            <Feather
              name="clock"
              size={14}
              color={isInProgress ? colors.accent : colors.primary}
            />
            <Text
              style={[
                styles.time,
                { color: isInProgress ? colors.accent : colors.primary },
              ]}
            >
              {appointment.time}
            </Text>
            <Text style={[styles.duration, { color: colors.mutedForeground }]}>
              {appointment.duration}min
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={[styles.patientName, { color: colors.foreground }]}>
              {appointment.patientName}
            </Text>
            <View style={styles.statusRow}>
              <View
                style={[styles.statusDot, { backgroundColor: status.color }]}
              />
              <Text style={[styles.statusLabel, { color: colors.mutedForeground }]}>
                {status.label}
              </Text>
            </View>
          </View>

          {!isCompleted && appointment.status !== "cancelled" && (
            <View
              style={[styles.playBtn, { backgroundColor: colors.primary + "12" }]}
            >
              <Feather
                name={isInProgress ? "activity" : "play"}
                size={18}
                color={colors.primary}
              />
            </View>
          )}

          {isCompleted && (
            <Feather name="check-circle" size={22} color={colors.success} />
          )}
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  activePill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 10,
    gap: 5,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  activeText: {
    fontSize: 11,
    fontFamily: "Nunito_700Bold",
    letterSpacing: 0.3,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  timeBox: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: "center",
    gap: 2,
    minWidth: 66,
  },
  time: {
    fontSize: 16,
    fontFamily: "Nunito_700Bold",
  },
  duration: {
    fontSize: 11,
    fontFamily: "Nunito_400Regular",
  },
  info: {
    flex: 1,
    gap: 4,
  },
  patientName: {
    fontSize: 16,
    fontFamily: "Nunito_700Bold",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusLabel: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
  },
  playBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
});
