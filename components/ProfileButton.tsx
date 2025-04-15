import React, { useRef } from "react";
import { Animated, Pressable, View } from "react-native";
import ProfileIcon from "../assets/icons/profile_icon.svg";
import { Text } from "./ui/text";

type ProfileButtonProps = {
  onClick?: () => void;
};

export default function ProfileButton({ onClick }: ProfileButtonProps) {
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
        className="rounded-full w-20 h-20 overflow-hidden bg-neutral-800"
      >
        <View className="flex-1 items-center justify-center">
          <ProfileIcon width={24} height={24} />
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
          className="items-center justify-center"
        >
          <ProfileIcon width={24} height={24} />
        </Animated.View>
      </Pressable>
      <Text className="text-white text-base mt-2">Profile</Text>
    </View>
  );
}