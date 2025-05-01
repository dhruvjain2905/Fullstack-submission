import CenteredScrollView from "@/components/CenteredScrollView";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useAsyncFn } from "@/hooks/useAsyncFn";
import UserService from "@/lib/services/user-service";
import { UserRole } from "@/lib/types/user";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, View } from "react-native";
import { AuthService } from "../../lib/services/auth-service";

const authService = new AuthService();
const userService = new UserService();

const SignUp: React.FC = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.CLIENT);

  const [handleSignUpState, handleSignUpFn] = useAsyncFn(async () => {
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
          router.push("/sign-up/approval-request");
          return;
        }
      } else {
        router.push("/sign-up/emergency-contacts");
      }

      // Proceed with signup if whitelisted or client
      await authService.signUp(email, password, firstName, lastName);

      await userService.createUser({
        email,
        role,
        first_name: firstName,
        last_name: lastName,
      });

      router.push("../client/home");
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert("Error", error.message);
      } else {
        Alert.alert("Error", "An unknown error occurred");
      }
    }
  }, [
    userService,
    authService,
    router,
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    role,
  ]);

  return (
    <CenteredScrollView>
      <View className="w-96 items-center pt-12 pb-12">
        <Image
          source={require("/assets/images/icv-logo.png")}
          alt="Logo"
          className="w-28 h-28 mb-6"
        />
        <Text className="text-2xl font-bold text-white text-center mb-6">
          Let's Get Started
        </Text>

        <VStack className="w-full gap-6">
          <HStack className="w-full flex-row gap-4">
            <View className="flex-1">
              <Text className="font-medium text-white mb-2">First Name</Text>
              <Input
                size="md"
                variant="outline"
                className="bg-black h-16 rounded-xl"
              >
                <InputField
                  placeholder="First"
                  value={firstName}
                  onChangeText={setFirstName}
                />
              </Input>
            </View>

            <View className="flex-1">
              <Text className="font-medium text-white mb-2">Last Name</Text>
              <Input
                size="md"
                variant="outline"
                className="bg-black h-16 rounded-xl"
              >
                <InputField
                  placeholder="Last"
                  value={lastName}
                  onChangeText={setLastName}
                />
              </Input>
            </View>
          </HStack>

          <View className="w-full">
            <Text className="font-medium text-white mb-2">Email</Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-16 rounded-xl"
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

          <View className="w-full">
            <Text className="font-medium text-white mb-2">
              Create a Password
            </Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-16 rounded-xl"
            >
              <InputField
                value={password}
                onChangeText={setPassword}
                keyboardType="default"
                type="password"
              />
            </Input>
          </View>

          <View>
            <Text className="font-medium text-white mb-2">
              Confirm Password
            </Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-16 rounded-xl focus:outline-none"
            >
              <InputField
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                keyboardType="default"
                type="password"
              />
            </Input>
          </View>

          {/* <View>
            <Text className="font-medium text-white mb-2">
              Choose Your Role
            </Text>
            <View className="flex-row w-full">
              <Button
                onPress={() => setRole(UserRole.CLIENT)}
                variant="outline"
                className={`border-2 w-[45%] mr-2 ml-3 rounded-md ${
                  role === UserRole.CLIENT
                    ? "bg-green-500 border-green-500"
                    : "bg-white border-black"
                }`}
              >
                <ButtonText
                  className={
                    role === UserRole.CLIENT ? "text-white" : "text-black"
                  }
                >
                  Client
                </ButtonText>
              </Button>
              <Button
                onPress={() => setRole(UserRole.CASE_MANAGER)}
                variant="outline"
                className={`border-2 w-[45%] ml-2 rounded-md ${
                  role === UserRole.CASE_MANAGER
                    ? "bg-green-500 border-green-500"
                    : "bg-white border-black"
                }`}
              >
                <ButtonText
                  className={
                    role === UserRole.CASE_MANAGER ? "text-white" : "text-black"
                  }
                >
                  Case Manager
                </ButtonText>
              </Button>
            </View>
          </View> */}

          <Button
            className="w-full mt-6"
            action="primary"
            onPress={handleSignUpFn}
            disabled={handleSignUpState.loading}
          >
            <ButtonText className="text-white">
              {handleSignUpState.loading ? "Loading..." : "Sign Up"}
            </ButtonText>
          </Button>

          <Text className="text-sm text-center">
            Already have an account?{" "}
            <Text
              onPress={() => router.replace("/sign-in")}
              className="text-sm underline"
            >
              Log in
            </Text>
          </Text>
        </VStack>
      </View>
    </CenteredScrollView>
  );

  // return (
  //   <ThemedView className="flex-1">
  //     {/* <KeyboardAvoidingView
  //       style={{ flex: 1, flexDirection: "column", justifyContent: "center" }}
  //       behavior={Platform.OS === "ios" ? "padding" : "height"}
  //     > */}
  //     <SafeAreaView className="flex-1">
  //       <ScrollView contentContainerClassName="flex-1">
  //         <View className="flex-1">
  //           <View className="w-96 items-center pt-12 pb-12">
  //             <Image
  //               source={require("/assets/images/icv-logo.png")}
  //               alt="Logo"
  //               className="w-24 h-24 mb-6"
  //             />
  //             <Text className="text-2xl font-bold text-white text-center mb-6">
  //               Let's Get Started
  //             </Text>
  //             <View className="w-full mb-4 flex-row">
  //               <View className="w-[48%]">
  //                 <Text className="font-medium text-white mb-2">
  //                   First Name
  //                 </Text>
  //                 <Input
  //                   size="md"
  //                   variant="outline"
  //                   className="bg-black h-16 rounded-xl"
  //                 >
  //                   <InputField
  //                     placeholder="First"
  //                     value={firstName}
  //                     onChangeText={setFirstName}
  //                   />
  //                 </Input>
  //               </View>
  //               <View className="w-[48%] ml-2">
  //                 <Text className="font-medium text-white mb-2">Last Name</Text>
  //                 <Input
  //                   size="md"
  //                   variant="outline"
  //                   className="bg-black h-16 rounded-xl"
  //                 >
  //                   <InputField
  //                     placeholder="Last"
  //                     value={lastName}
  //                     onChangeText={setLastName}
  //                   />
  //                 </Input>
  //               </View>
  //             </View>

  //             <View className="w-full mb-4">
  //               <Text className="font-medium text-white mb-2">Email</Text>
  //               <Input
  //                 size="md"
  //                 variant="outline"
  //                 className="bg-black h-16 rounded-xl mb-4"
  //               >
  //                 <InputField
  //                   placeholder="example@gmail.com"
  //                   value={email}
  //                   onChangeText={setEmail}
  //                   keyboardType="email-address"
  //                   autoCapitalize="none"
  //                   autoComplete="email"
  //                 />
  //               </Input>

  //               <Text className="font-medium text-white mb-2">
  //                 Create a Password
  //               </Text>
  //               <Input
  //                 size="md"
  //                 variant="outline"
  //                 className="bg-black h-16 rounded-xl mb-4"
  //               >
  //                 <InputField
  //                   value={password}
  //                   onChangeText={setPassword}
  //                   keyboardType="default"
  //                   type="password"
  //                 />
  //               </Input>

  //               <Text className="font-medium text-white mb-2">
  //                 Confirm Password
  //               </Text>
  //               <Input
  //                 size="md"
  //                 variant="outline"
  //                 className="bg-black h-16 rounded-xl focus:outline-none"
  //               >
  //                 <InputField
  //                   value={confirmPassword}
  //                   onChangeText={setConfirmPassword}
  //                   keyboardType="default"
  //                   type="password"
  //                 />
  //               </Input>

  //               <Text className="font-medium text-white mb-2">
  //                 Confirm Password
  //               </Text>
  //               <Input
  //                 size="md"
  //                 variant="outline"
  //                 className="bg-black h-16 rounded-xl focus:outline-none"
  //               >
  //                 <InputField
  //                   value={confirmPassword}
  //                   onChangeText={setConfirmPassword}
  //                   keyboardType="default"
  //                   type="password"
  //                 />
  //               </Input>

  //               <Text className="font-medium text-white mb-2">
  //                 Confirm Password
  //               </Text>
  //               <Input
  //                 size="md"
  //                 variant="outline"
  //                 className="bg-black h-16 rounded-xl focus:outline-none"
  //               >
  //                 <InputField
  //                   value={confirmPassword}
  //                   onChangeText={setConfirmPassword}
  //                   keyboardType="default"
  //                   type="password"
  //                 />
  //               </Input>
  //             </View>

  //             <View className="w-full mb-4">
  //               <Text className="font-medium text-white mb-2">
  //                 Choose Your Role
  //               </Text>
  //               <View className="flex-row w-full mb-4">
  //                 <Button
  //                   onPress={() => setRole(UserRole.CLIENT)}
  //                   variant="outline"
  //                   className={`border-2 w-[45%] mr-2 ml-3 rounded-md ${
  //                     role === UserRole.CLIENT
  //                       ? "bg-green-500 border-green-500"
  //                       : "bg-white border-black"
  //                   }`}
  //                 >
  //                   <ButtonText
  //                     className={
  //                       role === UserRole.CLIENT ? "text-white" : "text-black"
  //                     }
  //                   >
  //                     Client
  //                   </ButtonText>
  //                 </Button>
  //                 <Button
  //                   onPress={() => setRole(UserRole.CASE_MANAGER)}
  //                   variant="outline"
  //                   className={`border-2 w-[45%] ml-2 rounded-md ${
  //                     role === UserRole.CASE_MANAGER
  //                       ? "bg-green-500 border-green-500"
  //                       : "bg-white border-black"
  //                   }`}
  //                 >
  //                   <ButtonText
  //                     className={
  //                       role === UserRole.CASE_MANAGER
  //                         ? "text-white"
  //                         : "text-black"
  //                     }
  //                   >
  //                     Case Manager
  //                   </ButtonText>
  //                 </Button>
  //               </View>
  //             </View>
  //             <Button
  //               className="w-full h-16 bg-cyan-800 mb-4 rounded-xl"
  //               size="md"
  //               action="positive"
  //               onPress={handleSubmit}
  //             >
  //               <ButtonText className="text-white">Sign Up</ButtonText>
  //             </Button>
  //             <Text className="text-sm text-center">
  //               Already have an account?{" "}
  //               <Text
  //                 onPress={() => router.replace("/sign-in")}
  //                 className="text-sm underline"
  //               >
  //                 Log in
  //               </Text>
  //             </Text>
  //           </View>
  //         </View>
  //       </ScrollView>
  //     </SafeAreaView>
  //     {/* </KeyboardAvoidingView> */}
  //   </ThemedView>
  // );
};

export default SignUp;
