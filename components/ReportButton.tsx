import React, { useRef } from "react";
import { Animated, Pressable as RNPressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ReportIcon from "../assets/icons/report.svg";
import { Box } from "./ui/box";
import LinearGradient from "./ui/linear-gradient";
import { Text } from "./ui/text";

type ReportButtonProps = {
  onClick?: () => void;
};

export default function ReportButton({ onClick }: ReportButtonProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const handlePressIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  };

  const insets = useSafeAreaInsets();

  return (
    <Box
      className="absolute bottom-0 right-4"
      style={{
        paddingBottom: insets.bottom,
        paddingRight: insets.right,
      }}
    >
      <RNPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onClick}
        className="items-center justify-center rounded-full size-24 overflow-hidden shadow-xl"
      >
        <LinearGradient
          colors={["#BBBBBB", "#323232"]}
          start={[0, 0]}
          end={[1, 1]}
          className="size-full items-center justify-center"
        />

        <Box className="p-1 size-full absolute rounded-full overflow-hidden">
          <Box className="absolute top-1 left-1 size-full">
            <Animated.View
              style={[
                {
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  opacity: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 0],
                  }),
                },
              ]}
            >
              <LinearGradient
                colors={["#E16969", "#8E3534"]}
                start={[0, 0]}
                end={[1, 1]}
                className="size-full rounded-full items-center justify-center"
              >
                <ReportIcon />
                <Text className="text-white text-base font-medium mt-1">
                  Report
                </Text>
              </LinearGradient>
            </Animated.View>

            {/* Pressed Gradient */}
            <Animated.View
              style={[
                {
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  opacity: fadeAnim,
                },
              ]}
            >
              <LinearGradient
                colors={["#C85858", "#6E2C2B"]}
                start={[0, 0]}
                end={[1, 1]}
                className="size-full rounded-full items-center justify-center"
              >
                <ReportIcon />
                <Text className="text-white text-base font-medium mt-1">
                  Report
                </Text>
              </LinearGradient>
            </Animated.View>
          </Box>
        </Box>
      </RNPressable>
    </Box>
  );
}
