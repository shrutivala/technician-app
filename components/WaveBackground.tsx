
import React from "react";
import {
  StyleSheet,
  View,
  ViewStyle,
  StatusBar,
} from "react-native";
import Svg, { Path } from "react-native-svg";

interface WaveBackgroundProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export default function WaveBackground({
  children,
  style,
}: WaveBackgroundProps) {
  return (
    <View style={styles.safeContainer}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F1F6FF"
      />

      <View style={[styles.container, style]}>
        {/* Top Waves */}
        <View pointerEvents="none" style={styles.topWave}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 350 125"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 0 H350 V75 C260 65 220 25 170 0 Z"
              fill="#E7F5FF"
            />
            <Path
              d="M110 0 C180 20 220 80 350 110"
              stroke="#B9E2F8"
              strokeWidth={9}
              fill="none"
              opacity={0.65}
            />
            <Path
              d="M135 0 C200 30 250 80 350 105"
              stroke="#D0ECFC"
              strokeWidth={5}
              fill="none"
            />
            <Path
              d="M0 85 C55 35 100 20 145 0"
              stroke="#E1F1FC"
              strokeWidth={2}
              fill="none"
            />
          </Svg>
        </View>

        {/* Full Screen Content */}
        <View style={styles.content}>
          {children}
        </View>

        {/* Bottom Waves */}
        <View pointerEvents="none" style={styles.bottomWave}>
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 350 100"
            preserveAspectRatio="none"
          >
            <Path
              d="M0 65 C100 35 160 15 240 30 C290 40 320 30 350 25 V100 H0 Z"
              fill="#DDF1FC"
            />
            <Path
              d="M0 75 C100 45 170 15 250 28 C300 35 325 30 350 20"
              stroke="#8BC8EF"
              strokeWidth={5}
              fill="none"
              opacity={0.8}
            />
            <Path
              d="M0 90 C100 55 170 35 240 40 C290 45 320 35 350 30"
              stroke="#C2E7FA"
              strokeWidth={4}
              fill="none"
            />
          </Svg>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: "#F1F6FF",
  },

  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },

  topWave: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 125,
    zIndex: 0,
  },

  bottomWave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    zIndex: 0,
  },

  content: {
    flex: 1,
    width: "100%",
    zIndex: 1,
  },
});
