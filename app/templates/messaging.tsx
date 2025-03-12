import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/components/ui/text";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/AuthContext";
import MessageService from "@/lib/services/message-service";
import UserService from "@/lib/services/user-service";
import { supabase } from "@/lib/supabase";
import { CreateMessageDto } from "@/lib/types/message";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ScrollView } from "react-native";

interface MessagingProps {
  recipientId: string;
}

export default function Messaging({ recipientId }: MessagingProps) {
  const { user } = useAuth();
  const userService = new UserService();
  const messageService = new MessageService();
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState("");
  const [initials, setInitials] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const handleNewMessage = (payload: any) => {
    setMessages((prevMessages) => [...prevMessages, { ...payload.new }]);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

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
          messageService.getAllMessages(user.id),
          userService.getUserById(recipientId),
        ]);

        if (messagesData) {
          setMessages(messagesData);
        }

        if (userData) {
          setInitials(
            userData.first_name.charAt(0) + userData.last_name.charAt(0)
          );
        }
      } catch (error) {
        console.error("Error fetching messages data:", error);
        setInitials("--");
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
    if (inputText.trim() === "") return;

    const newMessage: CreateMessageDto = {
      sender_user_id: user.id,
      recipient_user_id: recipientId,
      content: inputText,
    };
    messageService.sendMessage(newMessage);

    setInputText("");
  };

  return (
    <Box className="h-full w-full flex flex-col justify-between">
      <Box className="absolute top-0 left-0 w-full mt-16 px-7">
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

      {isLoading ? (
        <Box className="flex-1 justify-center items-center">
          <Spinner />
        </Box>
      ) : messages.length == 0 ? (
        <Box className="flex-1">
          <Box className="flex flex-col items-center mt-44 gap-12 px-16">
            <Box className="w-28 h-28 rounded-full flex items-center justify-center border-4 border-white bg-[#2D6A88]">
              <Text className="text-4xl font-medium">{initials}</Text>
            </Box>
            <Text className="text-white text-center text-lg">
              {
                "Your chat history will be saved here.\nYou can always come back here and resume this conversation."
              }
            </Text>
          </Box>
        </Box>
      ) : (
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 px-4"
          contentContainerStyle={{
            marginTop: 24,
            paddingTop: 20,
            gap: 12,
          }}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((message) => (
            <Box
              key={message.id}
              className={`py-2 px-4 rounded-3xl max-w-[80%] ${
                message.sender_user_id === user.id
                  ? "bg-blue-500 self-end rounded-br-none"
                  : "bg-gray-700 self-start rounded-bl-none"
              }`}
            >
              <Text className="text-white">{message.content}</Text>
            </Box>
          ))}
        </ScrollView>
      )}

      <Box className="px-6 pt-3 pb-12 flex flex-row gap-3 w-full">
        <Textarea className="h-12 rounded-full px-5 border border-[#2A3741] focus:border flex-1">
          <TextareaInput
            placeholder="Type a message"
            value={inputText}
            onChangeText={setInputText}
          ></TextareaInput>
        </Textarea>
        <Button
          variant="link"
          action="primary"
          size="md"
          className="rounded-full h-12 w-12 bg-[#626262] flex items-center justify-center"
          onPress={handleSendMessage}
        >
          <Feather name="send" size={20} color="white" />
        </Button>
      </Box>
    </Box>
  );
}
