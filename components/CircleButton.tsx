import React from "react";
import { TouchableOpacity, View } from "react-native";
import { SvgProps } from "react-native-svg";
import { Text } from "./ui/text";

type CircleButtonProps = {
  onClick?: () => void;
  icon: React.FC<SvgProps>;
  text: string;
};

export default function CircleButton({
  onClick,
  icon: Icon,
  text,
}: CircleButtonProps) {
  return (
    <TouchableOpacity
      className="bg-neutral-800 rounded-3xl p-4 items-center"
      onPress={onClick}
    >
      <View className="mt-2">
        <Icon width={20} height={20} />
      </View>
      <View className={"mt-4"}>
        <Text className="text-white text-base">{text}</Text>
      </View>
    </TouchableOpacity>
  );
}
