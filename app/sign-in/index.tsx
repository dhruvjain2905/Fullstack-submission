import { Button, ButtonText } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import { useState } from "react";
// import { Link, LinkText } from "@/components/ui/link";
import { Link } from "expo-router";
import { Alert, SafeAreaView, View } from "react-native";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSignIn = async () => {
    try {
      setIsLoading(true);

      //Validate inputs
      if (!email || !password) {
        throw new Error("Please fill in all fields");
      }

      if (!validateEmail(email)) {
        throw new Error("Please enter a valid email address");
      }

      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long.");
      }

      //Attempt sign in
      await signIn(email, password);

      // Wait a brief moment to ensure user data is set
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Route based on user role
      if (user?.role === UserRole.CASE_MANAGER) {
        router.replace("/case-manager/home");
      } else {
        router.replace("/client/home");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="bg-neutral-900 flex-1 justify-center items-center">
      <View className="w-96 items-center">
        <Image
          source={require("/assets/images/icv-logo.png")}
          alt="Logo"
          className="w-24 h-24 mb-6"
        />
        <Text className="text-2xl font-bold text-white text-center mb-6">
          Welcome Back!
        </Text>

        <View className="w-full mb-4">
          <Text className="font-medium text-white mb-2">Email</Text>
          <Input
            size="md"
            variant="outline"
            className="bg-black h-16 rounded-xl focus:outline-none"
          >
            <InputField
              className="text-neutral-500"
              placeholder="example@gmail.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </Input>
        </View>

        <View className="w-full mb-8 relative">
          <Text className="font-medium text-white mb-2">
            Enter your password
          </Text>
          <Input
            size="md"
            variant="outline"
            className="bg-black h-16 rounded-xl focus:outline-none"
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
          className="w-full h-16 bg-cyan-800 mb-4 rounded-xl"
          size="md"
          action="positive"
          onPress={handleSignIn}
        >
          <ButtonText className="text-white">
            {isLoading ? "Signing in..." : "Log In"}
          </ButtonText>
        </Button>
        <Text className="text-sm text-center">
          Don't have an account yet?{" "}
          <Link href="/sign-up" className="underline">
            Sign Up
          </Link>
        </Text>
        <Text className="text-sm text-center pt-72">
          Are you a case manager?{" "}
          <Link href="/sign-up" className="underline">
            Log in here
          </Link>
        </Text>
      </View>
    </SafeAreaView>
  );
}
