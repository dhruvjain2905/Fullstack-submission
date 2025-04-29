import CenteredScrollView from "@/components/CenteredScrollView";
import { Button, ButtonText } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useAuth } from "@/hooks/AuthContext";
import { useAsyncFn } from "@/hooks/useAsyncFn";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import { useState } from "react";
// import { Link, LinkText } from "@/components/ui/link";
import { Alert, View } from "react-native";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const [handleSignInState, handleSignInFn] = useAsyncFn(async () => {
    try {
      if (!email || !password) {
        throw new Error("Please fill in all fields");
      }

      if (!validateEmail(email)) {
        throw new Error("Please enter a valid email address");
      }

      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long.");
      }

      // Sign in and get the role directly
      const role = await signIn(email, password);

      if (role === UserRole.CASE_MANAGER) {
        router.dismissAll();
        router.replace("/case-manager/home");
      } else {
        router.dismissAll();
        router.replace("/client/home");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign in");
    }
  }, [email, password, signIn, router]);

  return (
    <CenteredScrollView>
      <View className="w-96 items-center pt-12 pb-12">
        <Image
          source={require("/assets/images/icv-logo.png")}
          alt="Logo"
          className="w-28 h-28 mb-6"
        />
        <Text className="text-2xl font-bold text-white text-center mb-6">
          Welcome Back!
        </Text>

        <VStack className="w-full gap-6">
          <View className="w-full">
            <Text className="font-medium text-white mb-2">Email</Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-16 focus:outline-none"
            >
              <InputField
                placeholder="example@gmail.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </Input>
          </View>

          <View className="w-full relative">
            <Text className="font-medium text-white mb-2">
              Enter your password
            </Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black focus:outline-none"
            >
              <InputField
                value={password}
                onChangeText={setPassword}
                keyboardType="email-address"
                autoCapitalize="none"
                secureTextEntry
              />
            </Input>
          </View>

          <Button
            className="w-full mt-6"
            action="primary"
            onPress={handleSignInFn}
            disabled={handleSignInState.loading}
          >
            <ButtonText className="text-white">
              {handleSignInState.loading ? "Loading..." : "Log In"}
            </ButtonText>
          </Button>
          <Text className="text-sm text-center">
            Don't have an account yet?{" "}
            <Text
              onPress={() => router.replace("/sign-up")}
              className="text-sm underline"
            >
              Sign Up
            </Text>
          </Text>
        </VStack>
      </View>
    </CenteredScrollView>
  );
}
