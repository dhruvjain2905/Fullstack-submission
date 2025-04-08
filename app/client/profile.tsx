import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { supabase } from "@/lib/supabase";
import { User } from "@/lib/types/user";
import Entypo from "@expo/vector-icons/Entypo";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, SafeAreaView, ScrollView, View } from "react-native";

interface MessagingProps {
  recipientId: string;
}

export default function Messaging({ recipientId }: MessagingProps) {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasEditedEmail, setHasEditedEmail] = useState(false);
  const [hasEditedPassword, setHasEditedPassword] = useState(false);
  const [hasEditedDateOfBirth, setHasEditedDateOfBirth] = useState(false);
  const [hasEditedEmergencyContact, setHasEditedEmergencyContact] =
    useState(false);
  const userService = new UserService();

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!user?.id) return;

      try {
        const userDetails = await userService.getUserById(user.id);
        setCurrentUser(userDetails);
        setEmail(userDetails.email);
        if (userDetails.date_of_birth) {
          // Convert ISO date to MM/DD/YYYY format, handling timezone correctly
          const date = new Date(userDetails.date_of_birth);
          // Adjust for timezone offset
          date.setMinutes(date.getMinutes() + date.getTimezoneOffset());
          const formattedDate = `${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")}/${date.getFullYear()}`;
          setDateOfBirth(formattedDate);
        }
        if (userDetails.emergency_contact) {
          setEmergencyContact(userDetails.emergency_contact.toString());
        }
      } catch (error) {
        console.error("Error fetching user details:", error);
        Alert.alert("Error", "Failed to load user details");
      }
    };

    fetchUserDetails();
  }, [user?.id]);

  const handleEmailChange = (text: string) => {
    setHasEditedEmail(true);
    setEmail(text);
  };

  const handlePasswordChange = (text: string) => {
    setHasEditedPassword(true);
    setPassword(text);
  };

  const handleDateOfBirthChange = (text: string) => {
    setHasEditedDateOfBirth(true);
    setDateOfBirth(text);
  };

  const handleEmergencyContactChange = (text: string) => {
    setHasEditedEmergencyContact(true);
    setEmergencyContact(text);
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateDateOfBirth = (date: string) => {
    if (!date) return true; // Allow empty date
    const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
    if (!dateRegex.test(date)) return false;

    const [month, day, year] = date.split("/").map(Number);
    const dateObj = new Date(year, month - 1, day);
    return dateObj.getMonth() === month - 1 && dateObj.getDate() === day;
  };

  const validateEmergencyContact = (contact: string) => {
    if (!contact) return true; // Allow empty contact
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(contact.replace(/\D/g, ""));
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);

      // Validate email if it's been edited
      if (hasEditedEmail) {
        if (!email) {
          throw new Error("Please enter an email address");
        }
        if (!validateEmail(email)) {
          throw new Error("Please enter a valid email address");
        }
      }

      // Validate password only if it's been edited
      if (hasEditedPassword) {
        if (!password) {
          throw new Error("Please enter a password");
        }
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters long");
        }
      }

      // Validate date of birth if it's been edited
      if (hasEditedDateOfBirth && !validateDateOfBirth(dateOfBirth)) {
        throw new Error("Please enter a valid date of birth (MM/DD/YYYY)");
      }

      // Validate emergency contact if it's been edited
      if (
        hasEditedEmergencyContact &&
        !validateEmergencyContact(emergencyContact)
      ) {
        throw new Error("Please enter a valid 10-digit phone number");
      }

      // Update email in auth if it's been edited
      if (hasEditedEmail) {
        const { error: updateEmailError } = await supabase.auth.updateUser({
          email: email,
        });

        if (updateEmailError) throw updateEmailError;
      }

      // Update password in auth if it's been edited
      if (hasEditedPassword) {
        const { error: updatePasswordError } = await supabase.auth.updateUser({
          password: password,
        });

        if (updatePasswordError) throw updatePasswordError;
      }

      // Convert date of birth to ISO format if it exists
      let dateOfBirthISO = null;
      if (dateOfBirth) {
        const [month, day, year] = dateOfBirth.split("/").map(Number);
        dateOfBirthISO = new Date(year, month - 1, day).toISOString();
      }

      // Update user in database
      const updateData: any = {};

      if (hasEditedEmail) updateData.email = email;
      if (hasEditedDateOfBirth) updateData.date_of_birth = dateOfBirthISO;
      if (hasEditedEmergencyContact)
        updateData.emergency_contact = emergencyContact || null;

      // Only update if there are changes
      if (Object.keys(updateData).length > 0) {
        const { error: updateUserError } = await supabase
          .from("users")
          .update(updateData)
          .eq("id", user?.id);

        if (updateUserError) throw updateUserError;
      }

      Alert.alert("Success", "Profile updated successfully", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
      setPassword(""); // Clear password field after successful update
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`;
  };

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
            <Text className="text-4xl text-white">
              {currentUser
                ? getInitials(currentUser.first_name, currentUser.last_name)
                : "CN"}
            </Text>
          </Box>
          <Text className="text-white text-center text-2xl mt-6">
            {currentUser
              ? `${currentUser.first_name} ${currentUser.last_name}`
              : "Loading..."}
          </Text>
          <Text className="text-white text-center text-md mt-1">
            {currentUser?.role?.toLowerCase() || "Client"}
          </Text>
        </Box>

        <View className="w-96 items-center mt-6">
          <View className="w-11/12 mb-4">
            <Text className="font-small text-white mb-2">Email</Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-12 rounded-xl"
            >
              <InputField
                className="text-neutral-500"
                placeholder="example@gmail.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={hasEditedEmail ? email : currentUser?.email || ""}
                onChangeText={handleEmailChange}
              />
            </Input>
          </View>

          <View className="w-11/12 mb-4 relative">
            <Text className="font-small text-white mb-2">
              Enter your password
            </Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-12 rounded-xl flex-row items-center"
            >
              <InputField
                placeholder="Enter new password"
                keyboardType="email-address"
                autoCapitalize="none"
                secureTextEntry
                value={hasEditedPassword ? password : "••••••••"}
                onChangeText={handlePasswordChange}
              />
            </Input>
          </View>

          <View className="w-11/12 mb-4 relative">
            <Text className="font-small text-white mb-2">Date of Birth</Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-12 rounded-xl flex-row items-center"
            >
              <InputField
                placeholder="MM/DD/YYYY"
                keyboardType="numeric"
                autoCapitalize="none"
                value={
                  hasEditedDateOfBirth
                    ? dateOfBirth
                    : currentUser?.date_of_birth
                      ? (() => {
                          const date = new Date(currentUser.date_of_birth);
                          date.setMinutes(
                            date.getMinutes() + date.getTimezoneOffset()
                          );
                          return date.toLocaleDateString("en-US", {
                            month: "2-digit",
                            day: "2-digit",
                            year: "numeric",
                          });
                        })()
                      : ""
                }
                onChangeText={handleDateOfBirthChange}
              />
            </Input>
          </View>

          <View className="w-11/12 mb-4 relative">
            <Text className="font-small text-white mb-2">
              Emergency Contact
            </Text>
            <Input
              size="md"
              variant="outline"
              className="bg-black h-12 rounded-xl flex-row items-center"
            >
              <InputField
                placeholder="XXXXXXXX"
                keyboardType="phone-pad"
                autoCapitalize="none"
                value={
                  hasEditedEmergencyContact
                    ? emergencyContact
                    : currentUser?.emergency_contact?.toString() || ""
                }
                onChangeText={handleEmergencyContactChange}
              />
            </Input>
          </View>

          <Button
            className="w-11/12 h-12 bg-cyan-800 mb-4 mt-7"
            size="md"
            variant="gradient"
            gradientColors={['#2D6A88', '#607D94']}
            gradientStart={[0, 0]}
            gradientEnd={[1, 0]}
            onPress={handleSave}
            disabled={isLoading}
          >
            <ButtonText className="text-white">
              {isLoading ? "Saving..." : "Save"}
            </ButtonText>
          </Button>

          <Button
            action="negative"
            size="sm"
            onPress={() => {
              signOut();
            }}
          >
            <ButtonText className="text-white">Sign Out</ButtonText>
          </Button>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}
