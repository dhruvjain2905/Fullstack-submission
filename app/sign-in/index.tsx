import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, SafeAreaView, View } from "react-native";

export default function SignInPage() {
  const router = useRouter();
  const { signIn } = useAuth();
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

      //Redirect on success
      router.replace("/inside");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView>
      <View>
        <Box className="h-full w-full items-center justify-center">
          <View className="w-full max-w-sm space-y-6">
            <Text className="text-2xl font-bold text-center mb-8">Sign In</Text>

            <View className="space-y-4 w-full">
              <View className="space-y-2">
                <Text className="font-medium">Email</Text>
                <Input size="md" variant="outline">
                  <InputField
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                  />
                </Input>
              </View>

              <View className="space-y-2">
                <Text className="font-medium">Password</Text>
                <Input size="md" variant="outline">
                  <InputField
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    secureTextEntry
                  />
                </Input>
              </View>
            </View>

            <Button
              size="md"
              variant="solid"
              action="positive"
              onPress={handleSignIn}
            >
              <ButtonText>{isLoading ? "Signing in..." : "Sign In"}</ButtonText>
            </Button>
          </View>
        </Box>
      </View>
    </SafeAreaView>
  );
}
