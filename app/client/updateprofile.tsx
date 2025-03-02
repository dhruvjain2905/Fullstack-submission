import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import MessageService from "@/lib/services/message-service";
import UserService from "@/lib/services/user-service";
import { CreateMessageDto } from "@/lib/types/message";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";
import { Input, InputField } from "@/components/ui/input";
import { useRouter } from "expo-router";
// import { Link, LinkText } from "@/components/ui/link";
import { Alert, SafeAreaView, View } from "react-native";
import { ScrollView } from "react-native";

interface MessagingProps {
  recipientId: string;
}

export default function Messaging({ recipientId }: MessagingProps) {


  return (
    <ScrollView>

    <SafeAreaView className="bg-neutral-900 flex-1 justify-center items-center">

    <Box className="absolute top-0 left-0 w-full mt-8 px-7">
        <Link href="/inside" asChild>
          <Button
            variant="link"
            action="primary"
            size="sm"
            className="gap-1 self-start"
          >
            <Entypo name="chevron-left" size={16} color="white" />
            <ButtonText size="sm" className="text-white">
              Home
            </ButtonText>
          </Button>
        </Link>
      </Box>

        <Box className="flex flex-col mt-12 items-center">
            <Box className="w-24 h-24 rounded-full flex items-center justify-center border-4 border-white bg-[#2D6A88]">
              <Text className="text-4xl text-white">CN</Text>
            </Box>
            <Text className="text-white text-center text-2xl mt-6">
              {
                "Client Name"
              }
            </Text>
            <Text className="text-white text-center text-md mt-1">
              {
                "Client"
              }
            </Text>

        </Box>

        <View className="w-96 items-center mt-6">
        <View className="w-11/12 mb-4">
          <Text className="font-small text-white mb-2">Email</Text>
          <Input
            size="md"
            variant="outline focus:outline-none"
            className="bg-black h-12 rounded-xl"
          >
            <InputField
              className="text-neutral-500"
              placeholder="example@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </Input>
        </View>

        <View className="w-11/12 mb-4 relative">
          <Text className="font-small text-white mb-2">
            Enter your password
          </Text>
          <Input
            size="md"
            variant="outline focus:outline-none"
            className="bg-black h-12 rounded-xl flex-row items-center"
          >
            <InputField
              placeholder ='XXXXXXXX'
              keyboardType="email-address"
              autoCapitalize="none"
              secureTextEntry
            />
          </Input>
        </View>

        <View className="w-11/12 mb-4 relative">
          <Text className="font-small text-white mb-2">
            Date of Birth
          </Text>
          <Input
            size="md"
            variant="outline focus:outline-none"
            className="bg-black h-12 rounded-xl flex-row items-center"
          >
            <InputField
              placeholder ='MM/DD/YYYY'
              keyboardType="email-address"
              autoCapitalize="none"
              secureTextEntry
            />
          </Input>
        </View>

        <View className="w-11/12 mb-4 relative">
          <Text className="font-small text-white mb-2">
            Emergency Contact
          </Text>
          <Input
            size="md"
            variant="outline focus:outline-none"
            className="bg-black h-12 rounded-xl flex-row items-center"
          >
            <InputField
              placeholder ='XXXXXXXX'
              keyboardType="email-address"
              autoCapitalize="none"
              secureTextEntry
            />
          </Input>
        </View>

        <Button
          className="w-11/12 h-12 bg-cyan-800 mb-4 mt-7"
          size="md"
          variant="solid"
          action="positive"
        >
          <ButtonText className="text-white">
            Save
          </ButtonText>
        </Button>
      </View>


    </SafeAreaView>

    </ScrollView>
  );
}