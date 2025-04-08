import { ThemedView } from "@/components/ThemedView";
import { supabase } from "@/lib/supabase";
import { EmergencyContact } from "@/lib/types/emergencyContact";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Button, ButtonText } from "@/components/ui/button";

export default function EmergencyContactsPage() {
  const [contacts, setContacts] = useState<EmergencyContact[]>([
    { id: "", name: "", email: "", relationship: "" },
  ]);

  const handleAddContact = () => {
    if (contacts.length < 3) {
      setContacts([
        ...contacts,
        { id: "", name: "", email: "", relationship: "" },
      ]);
    } else {
      alert("You can only add a maximum of 3 emergency contacts.");
    }
  };

  const handleChange = (
    index: number,
    field: keyof EmergencyContact,
    value: string
  ) => {
    const newContacts = [...contacts];
    newContacts[index][field] = value;
    setContacts(newContacts);
  };

  const handleDone = async () => {
    try {
      const { data, error } = await supabase.from("emergency_contacts").insert(
        contacts.map((contact) => ({
          user_id: "6f0c5b62-9fda-4d27-9184-bbfc2138d08d",
          name: contact.name,
          relationship: contact.relationship,
          email: contact.email,
        }))
      );

      if (error) {
        throw error;
      }

      console.log("Contacts added:", data);
      alert("Emergency contacts added successfully!");
    } catch (error) {
      console.error("Error adding contacts:", error);
      alert("Failed to add emergency contacts.");
    }
  };

  return (
    <ThemedView className="flex-1 p-5 bg-[#151515]">
      <Image
        source={require("@/assets/images/icv-logo.png")}
        className="w-[100px] h-[100px] self-center mb-5"
      />
      <Text className="text-2xl text-white mb-5 text-center">
        Who should we contact{"\n"}during an emergency?
      </Text>
      <ScrollView>
        {contacts.map((contact, index) => (
          <View key={index} className="mb-5">
            <Text className="text-white mb-2 text-base">
              Emergency Contact Name
            </Text>
            <TextInput
              className="h-[50px] bg-black rounded border-transparent px-2.5 mb-2.5 text-white"
              placeholder="First, Last"
              placeholderTextColor="#666"
              value={contact.name}
              onChangeText={(text) => handleChange(index, "name", text)}
            />
            <Text className="text-white mb-2 text-base">
              Email
            </Text>
            <TextInput
              className="h-[50px] bg-black rounded border-transparent px-2.5 mb-2.5 text-white"
              placeholder="example@gmail.com"
              placeholderTextColor="#666"
              value={contact.email}
              onChangeText={(text) => handleChange(index, "email", text)}
            />
            <Text className="text-white mb-2 text-base">
              Relationship
            </Text>
            <TextInput
              className="h-[50px] bg-black rounded border-transparent px-2.5 mb-2.5 text-white"
              placeholder=""
              placeholderTextColor="#666"
              value={contact.relationship}
              onChangeText={(text) => handleChange(index, "relationship", text)}
            />
          </View>
        ))}
        <Button
          variant="link"
          className="self-end mb-5"
          onPress={handleAddContact}
        >
          <ButtonText className="text-white text-base">
            + Add another contact
          </ButtonText>
        </Button>
        <Button
          className="w-full h-12"
          variant="gradient"
          gradientColors={['#2D6A88', '#607D94']}
          gradientStart={[0, 0]}
          gradientEnd={[1, 0]}
          onPress={handleDone}
        >
          <ButtonText className="text-white">Done</ButtonText>
        </Button>
      </ScrollView>
    </ThemedView>
  );
}
