import { Text } from "@/components/ui/text";
import { SafeAreaView, View, TouchableOpacity } from "react-native";
import React from "react";
import { useAuth } from "@/hooks/AuthContext";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import { Box } from "@/components/ui/box";
import Entypo from "@expo/vector-icons/Entypo";

export default function Profile() {
  const { user } = useAuth();
  const router = useRouter();
  const isClient = user?.role === UserRole.CLIENT;

  return (
    <SafeAreaView className="bg-neutral-900 flex-1">
      <Box className="absolute top-0 left-0 w-full mt-16 px-7">
        <TouchableOpacity 
          className="flex-row items-center gap-1"
          onPress={() => router.back()}
        >
          <Entypo name="chevron-left" size={24} color="white" />
          <Text className="text-white text-lg">Back</Text>
        </TouchableOpacity>
      </Box>
      
      <View className="flex-1 items-center justify-center">
        <Text className="text-white text-2xl">
          {isClient ? "Client Profile" : "Case Manager Profile"}
        </Text>
      </View>
    </SafeAreaView>
  );
} 