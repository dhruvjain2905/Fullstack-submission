// app/client/messaging/[id].tsx

import { useLocalSearchParams } from "expo-router";
import { View, Text, FlatList, TextInput, Button, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import MessageService from "../../../lib/services/message-service";
import { Message } from "../../../lib/types/message";

const messageService = new MessageService();

export default function ClientMessagingPage() {
  const { id } = useLocalSearchParams(); // Extract dynamic `id`
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch messages for the case
  useEffect(() => {
    async function fetchMessages() {
      if (id) {
        const fetchedMessages = await messageService.getMessagesByCase(id as string);
        if (fetchedMessages) setMessages(fetchedMessages);
      }
    }
    fetchMessages();
  }, [id]);

  // Handle sending a new message
  async function handleSendMessage() {
    if (!newMessage.trim()) return;
    setLoading(true);

    const messageData = {
      case_id: id as string,
      user_id: "client-user-id", // Replace with actual client user ID
      content: newMessage,
    };

    const sentMessage = await messageService.sendMessage(messageData);
    if (sentMessage) {
      setMessages((prevMessages) => [...prevMessages, sentMessage]);
      setNewMessage(""); // Clear input
    }

    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Client Messaging Page</Text>
      <Text style={styles.subtitle}>Case ID: {id}</Text>

      {/* Messages List */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.messageContainer}>
            <Text style={styles.messageContent}>{item.content}</Text>
            <Text style={styles.messageTimestamp}>{new Date(item.sent_at).toLocaleTimeString()}</Text>
          </View>
        )}
      />

      {/* Input Field */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          value={newMessage}
          onChangeText={setNewMessage}
        />
        <Button title="Send" onPress={handleSendMessage} disabled={loading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    marginBottom: 16,
  },
  messageContainer: {
    padding: 8,
    marginVertical: 4,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
  },
  messageContent: {
    fontSize: 16,
  },
  messageTimestamp: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginRight: 8,
  },
});