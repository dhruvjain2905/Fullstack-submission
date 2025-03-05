import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { ThemedView } from "@/components/ThemedView";
import { EmergencyContact } from "@/lib/types/emergencyContact";
import { supabase } from "@/lib/supabase";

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
    <ThemedView style={styles.container}>
      <Image
        source={require("@/assets/images/icv-logo.png")}
        style={styles.logo}
      />
      <Text style={styles.title}>
        Who should we contact{"\n"}during an emergency?
      </Text>
      <ScrollView>
        {contacts.map((contact, index) => (
          <View key={index} style={styles.contactContainer}>
            <Text style={styles.label}>Emergency Contact Name</Text>
            <TextInput
              style={[
                styles.input,
                {
                  height: 50,
                  borderColor: "transparent",
                  backgroundColor: "#000000",
                },
              ]}
              placeholder="First, Last"
              value={contact.name}
              onChangeText={(text) => handleChange(index, "name", text)}
            />
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[
                styles.input,
                {
                  height: 50,
                  borderColor: "transparent",
                  backgroundColor: "#000000",
                },
              ]}
              placeholder="example@gmail.com"
              value={contact.email}
              onChangeText={(text) => handleChange(index, "email", text)}
            />
            <Text style={styles.label}>Relationship</Text>
            <TextInput
              style={[
                styles.input,
                {
                  height: 50,
                  borderColor: "transparent",
                  backgroundColor: "#000000",
                },
              ]}
              placeholder=""
              value={contact.relationship}
              onChangeText={(text) => handleChange(index, "relationship", text)}
            />
          </View>
        ))}
        <TouchableOpacity
          style={[styles.addButton, { alignSelf: "flex-end" }]}
          onPress={handleAddContact}
        >
          <Text style={styles.addButtonText}>+ Add another contact</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#151515",
  },
  title: {
    fontSize: 24,
    color: "#FFFFFF",
    marginBottom: 20,
    textAlign: "center",
  },
  contactContainer: {
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "#FFFFFF",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    color: "#FFFFFF",
    backgroundColor: "#333333",
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginBottom: 20,
  },
  label: {
    color: "#FFFFFF",
    marginBottom: 8,
    fontSize: 16,
  },
  addButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
  doneButton: {
    backgroundColor: "#436D89",
    borderRadius: 8,
    paddingVertical: 15,
    width: "100%",
  },
  doneButtonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
  },
});
