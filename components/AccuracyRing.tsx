import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";

import { useColors } from "@/hooks/useColors";

type Props = {
  accuracy: number;
  total: number;
  correct: number;
  size?: number;
};

export function AccuracyRing({ accuracy, total, correct, size = 100 }: Props) {
  const colors = useColors();
  const scale = useSharedValue(0.85);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 12 });
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - accuracy / 100);

  const ringColor =
    accuracy >= 80
      ? colors.correct
      : accuracy >= 60
        ? colors.warning
        : colors.error;

  return (
    <Animated.View style={[styles.container, animStyle]}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.border}
          strokeWidth={8}
          fill="transparent"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={ringColor}
          strokeWidth={8}
          fill="transparent"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Text style={[styles.percent, { color: ringColor }]}>
          {isNaN(accuracy) ? "—" : `${Math.round(accuracy)}%`}
        </Text>
        <Text style={[styles.label, { color: colors.mutedForeground }]}>
          {correct}/{total}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  percent: {
    fontSize: 20,
    fontFamily: "Nunito_700Bold",
  },
  label: {
    fontSize: 12,
    fontFamily: "Nunito_400Regular",
  },
});
