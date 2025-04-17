import React, { useRef } from "react";
import { Animated, Pressable, View } from "react-native";
import { Text } from "./ui/text";
import { SvgProps } from "react-native-svg";

type CircleButtonProps = {
  onClick?: () => void;
  icon: React.FC<SvgProps>;
  text: string;
};

export default function CircleButton({ onClick, icon: Icon, text }: CircleButtonProps) {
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

  return (
    <View className="items-center">
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onClick}
        className="rounded-2xl w-28 h-28 overflow-hidden"
        style={{ backgroundColor: '#333333' }}
      >
        <View className="size-full items-center justify-center gap-2">
          <Icon width={20} height={20} />
          <Text className="text-white text-sm">{text}</Text>
        </View>

        <Animated.View
          style={[
            {
              position: "absolute",
              height: "100%",
              width: "100%",
              opacity: fadeAnim,
              backgroundColor: "#171717",
            },
          ]}
          className="items-center justify-center gap-2"
        >
          <Icon width={20} height={20} />
          <Text className="text-white text-sm">{text}</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
} 