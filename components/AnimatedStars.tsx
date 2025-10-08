import React, { useMemo, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing
} from "react-native-reanimated";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Star = { key: string; cx: number; cy: number; r: number; delay: number };
const STAR_COUNT = 50;

// A single star that animates its opacity without mutating during render.
function TwinkleStar({ cx, cy, r, delay }: { cx: number; cy: number; r: number; delay: number }) {
  const opacity = useSharedValue(0.4);

  // Start the animation in an effect (not during render)
  useEffect(() => {
    const start = () => {
      opacity.value = withRepeat(
        withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
        -1,
        true
      );
    };
    const t = setTimeout(start, delay);
    return () => clearTimeout(t);
  }, [delay, opacity]);

  const animatedProps = useAnimatedProps(() => ({
    opacity: opacity.value
  }));

  return <AnimatedCircle cx={cx} cy={cy} r={r} fill="#FFFFFF" animatedProps={animatedProps} />;
}

export default function AnimatedStars() {
  // Keep star positions stable across renders
  const stars: Star[] = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }).map((_, i) => ({
        key: `s-${i}`,
        cx: Math.random() * 100,
        cy: Math.random() * 100,
        r: Math.random() * 0.8 + 0.4,
        delay: Math.random() * 1200
      })),
    []
  );

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100">
        {stars.map((s) => (
          <TwinkleStar key={s.key} cx={s.cx} cy={s.cy} r={s.r} delay={s.delay} />
        ))}
      </Svg>
    </View>
  );
}
