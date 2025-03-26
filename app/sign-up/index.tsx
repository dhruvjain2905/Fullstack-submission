import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import UserService from "@/lib/services/user-service";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, SafeAreaView, TextInput, View } from "react-native";
import { Link } from "expo-router";
import { AuthService } from "../../lib/services/auth-service";
const authService = new AuthService();

const SignUp: React.FC = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.CLIENT);

  const userService = new UserService();

  const handleSubmit = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    } else if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }

    try {
      // Check whitelist if role is case manager
      if (role === UserRole.CASE_MANAGER) {
        const result = await authService.isCaseManagerWhitelisted(email);
        if (!result.isWhitelisted) {
          router.push("../sign-up/approval-request");
          return;
        }
      }

      // Proceed with signup if whitelisted or client
      await authService.signUp(email, password, firstName, lastName);

      await userService.createUser({
        email,
        role,
        first_name: firstName,
        last_name: lastName,
      });

      Alert.alert("Success", "Account created successfully");
      router.replace("/inside");
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "An unknown error occurred");
      }
    }

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <SafeAreaView className="bg-neutral-900 flex-1 justify-center items-center">
      <View>
        <Text className="title">Let's Get Started</Text>
        <Box>
          <Box className="inputContainer">
            <Text>First Name:</Text>
            <TextInput
              value={firstName}
              onChangeText={setFirstName}
            />
          </Box>
          <Box className="inputContainer">
            <Text>Last Name:</Text>
            <TextInput
              value={lastName}
              onChangeText={setLastName}
            />
          </Box>
        </Box>

        <Box className="inputContainer">
          <Text>Email:</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </Box>
        <Box className="inputContainer">
          <Text>Password:</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </Box>
        <Box className="inputContainer">
          <Text>Confirm Password:</Text>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </Box>
        <Box className="inputContainer">
          <Text>Choose your role:</Text>
          <Box className="flex-row space-x-4">
            <Button 
              onPress={() => setRole(UserRole.CLIENT)}
              variant="outline"
              className={`border-2 ${
                role === UserRole.CLIENT 
                  ? "bg-green-500 border-green-500" 
                  : "bg-white border-black"
              }`}
            >
              <ButtonText className={
                role === UserRole.CLIENT 
                  ? "text-white" 
                  : "text-black"
              }>
                Client
              </ButtonText>
            </Button>
            <Button 
              onPress={() => setRole(UserRole.CASE_MANAGER)}
              variant="outline"
              className={`border-2 ${
                role === UserRole.CASE_MANAGER 
                  ? "bg-green-500 border-green-500" 
                  : "bg-white border-black"
              }`}
            >
              <ButtonText className={
                role === UserRole.CASE_MANAGER 
                  ? "text-white" 
                  : "text-black"
              }>
                Case Manager
              </ButtonText>
            </Button>
          </Box>
        </Box>
        <Button onPress={handleSubmit}>
          <ButtonText>Sign Up</ButtonText>
        </Button>
        <Text className="text-sm text-center pt-72">
          Are you a case manager?{" "}
          <Link href="/sign-in" className="underline">
            Log in here
          </Link>
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;
