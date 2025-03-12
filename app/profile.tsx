import { Text } from "@/components/ui/text";
import { SafeAreaView, View } from "react-native";
import React from "react";
import { useAuth } from "@/hooks/AuthContext";
import { UserRole } from "@/lib/types/user";

export default function Profile() {
  const { user } = useAuth();
  console.log('Profile user:', user);
  const isClient = user?.role === UserRole.CLIENT;
  console.log('Is client in profile:', isClient);

  return (
    <SafeAreaView className="bg-neutral-900 flex-1">
      <View className="flex-1 items-center justify-center">
        <Text className="text-white text-2xl">
          {isClient ? "Client Profile" : "Case Manager Profile"}
        </Text>
      </View>
    </SafeAreaView>
  );
} 