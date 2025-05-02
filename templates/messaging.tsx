import { ThemedView } from "@/components/ThemedView";
import { Box } from "@/components/ui/box";
import { Button } from "@/components/ui/button";
import LinearGradient from "@/components/ui/linear-gradient";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { VStack } from "@/components/ui/vstack";
import { useAuth } from "@/hooks/AuthContext";
import MessageService from "@/lib/services/message-service";
import UserService from "@/lib/services/user-service";
import { supabase } from "@/lib/supabase";
import { CreateMessageDto } from "@/lib/types/message";
import { getInitials } from "@/lib/utils";
import Feather from "@expo/vector-icons/Feather";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { SafeAreaView, ScrollView, TouchableOpacity } from "react-native";
import { Stack, useNavigation } from "expo-router";
import { useLayoutEffect } from "react";

interface MessagingProps {
  recipientId: string;
}

export default function Messaging({ recipientId }: MessagingProps) {
  const { user } = useAuth();
  const navigation = useNavigation();
  const userService = new UserService();
  const messageService = new MessageService();
  const queryClient = useQueryClient();
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState("");
  const [initials, setInitials] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const handleNewMessage = (payload: any) => {
    setMessages((prevMessages) => [...prevMessages, { ...payload.new }]);
  };

  useLayoutEffect(() => {
    if (recipientName) {
      navigation.setOptions({ title: recipientName });
    }
  }, [navigation, recipientName]);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [messagesData, userData] = await Promise.all([
          messageService.getAllMessages(user.id, recipientId),
          userService.getUserById(recipientId),
        ]);

        
        
        if (messagesData) {
          setMessages(messagesData);
        }

        if (userData) {
          setInitials(
            getInitials(userData.first_name, userData.last_name) ?? "--"
          );
          setRecipientName(`${userData.first_name} ${userData.last_name}`);
        }
      } catch (error) {
        console.error("Error fetching messages data:", error);
        setInitials("--");
        setRecipientName("Unknown Contact");
      } finally {
        setIsLoading(false);
      }
    };

    // subscribe to realtime supabase updates on messages table
    const channel = supabase
      .channel("messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `sender_user_id=eq.${user.id}`,
        },
        handleNewMessage
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `recipient_user_id=eq.${user.id}`,
        },
        handleNewMessage
      )
      .subscribe();

    fetchData();

    return () => {
      channel.unsubscribe();
    };
  }, [user.id]);

  const handleSendMessage = async () => {
    const messageContent = inputText.trim();

    if (messageContent === "") return;

    setInputText("");

    const newMessage: CreateMessageDto = {
      sender_user_id: user.id,
      recipient_user_id: recipientId,
      content: messageContent,
    };

    try {
      await messageService.sendMessage(newMessage);
      queryClient.invalidateQueries({ queryKey: ["clients", user.id] });
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <Stack.Screen options={{ headerTitle: recipientName, headerTitleStyle:{color:"white"} }} />
      <SafeAreaView style={{ flex: 1 }}>
        <VStack style={{ width: "100%", height: "100%" }}>
          {isLoading ? (
            <Box style={{ flexGrow: 1, justifyContent: "center" }}>
              <Spinner />
            </Box>
          ) : messages.length == 0 ? (
            <Box style={{ flexGrow: 1 }}>
              <Box
                style={{
                  paddingTop: 90,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 38,
                }}
              >
                <LinearGradient
                  colors={["#2D6A88", "#C0DCE9"]}
                  start={{ x: 0.04, y: 0.5 }}
                  end={{ x: 4.28, y: 0.5 }}
                  style={{
                    width: 102,
                    height: 102,
                    justifyContent: "center",
                    alignItems: "center",
                    borderWidth: 4,
                    borderColor: "white",
                    borderRadius: 50,
                    display: "flex",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 38,
                      lineHeight: 58,
                      fontWeight: "500",
                      textAlign: "center",
                    }}
                  >
                    {initials}
                  </Text>
                </LinearGradient>
                <Text
                  style={{
                    width: 250,
                    color: "#616161",
                    fontSize: 16,
                    textAlign: "center",
                  }}
                >
                  {
                    "Your chat history will be saved here.\nYou can always come back here and resume this conversation."
                  }
                </Text>
              </Box>
            </Box>
          ) : (
            <ScrollView
              ref={scrollViewRef}
              style={{
                flexGrow: 1,
                padding: 8,
              }}
              contentContainerStyle={{
                flexGrow: 1,
                justifyContent: "flex-end",
                gap: 8,
              }}
              showsVerticalScrollIndicator={false}
            >
              {messages.map((message) => (
                <Box
                  key={message.id}
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 8,
                    borderRadius: 16,
                    maxWidth: "80%",
                    backgroundColor:
                      message.sender_user_id === user.id
                        ? "#3B82F6"
                        : "#374151",
                    alignSelf:
                      message.sender_user_id === user.id
                        ? "flex-end"
                        : "flex-start",
                    borderBottomRightRadius:
                      message.sender_user_id === user.id ? 0 : 16,
                    borderBottomLeftRadius:
                      message.sender_user_id === user.id ? 16 : 0,
                  }}
                >
                  <Text>{message.content}</Text>
                </Box>
              ))}
            </ScrollView>
          )}

          {/* Messaging Input */}
          <Box
            style={{
              width: "100%",
              padding: 22,
              paddingTop: 11,
              gap: 11,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Textarea
              style={{
                minHeight: 50,
                maxHeight: 100,
                paddingHorizontal: 22,
                paddingVertical: 14,
                borderRadius: 28,
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <TextareaInput
                placeholder="Type a message"
                value={inputText}
                onChangeText={setInputText}
                multiline={true}
                style={{
                  minHeight: 22,
                  maxHeight: 100,
                  lineHeight: 22,
                  textAlignVertical: "center",
                  fontSize: 14,
                  padding: 0,
                }}
                placeholderTextColor="#737373"
              ></TextareaInput>
            </Textarea>

            <Box
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: "#626262",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
              }}
            >
              <Button
                variant="link"
                onPress={handleSendMessage}
                style={{
                  width: "100%",
                  height: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: 0,
                  backgroundColor: "#626262",
                }}
              >
                <Feather name="send" size={22} color="white" />
              </Button>
            </Box>
          </Box>
        </VStack>
      </SafeAreaView>
    </ThemedView>
  );
}
