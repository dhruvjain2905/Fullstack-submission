// app/templates/messaging.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  View,
  Text,
  Dimensions,
  TouchableWithoutFeedback,
  Keyboard,
  StatusBar,
} from 'react-native';
import { Button, ButtonText } from '@/components/ui/button';
import MessageService from '@/lib/services/message-service';
import { Message, CreateMessageDto } from '@/lib/types/message';
import { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from "@/lib/supabase";

const { width, height } = Dimensions.get('window');

type UserRole = 'client' | 'case-manager';

interface MessagingProps {
  caseId: string;
  userId: string;
  userRole: UserRole;
}

const Messaging: React.FC<MessagingProps> = ({ userId, userRole, caseId }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const messageService = new MessageService();
  
  const keyboardOffset = Platform.OS === 'ios' ? StatusBar.currentHeight || 90 : 0;

  // Add ref for subscription to prevent memory leaks
  const subscriptionRef = useRef<RealtimeChannel | null>(null);

  // Fetch initial messages
  useEffect(() => {
    const fetchMessages = async () => {
      const fetchedMessages = await messageService.getMessagesByCase(caseId);
      if (fetchedMessages) {
        const filteredMessages = fetchedMessages.filter(msg => 
          userRole === 'client' 
            ? msg.user_id.startsWith('case-manager')
            : msg.user_id.startsWith('client')
        );
        setMessages(filteredMessages);
      }
    };

    fetchMessages();
  }, [caseId, userRole]);

  // Set up real-time subscription
  useEffect(() => {
    // Subscribe to new messages for this specific case
    subscriptionRef.current = supabase
      .channel(`messages:${caseId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `case_id=eq.${caseId}`,
        },
        async (payload) => {
          // When a new message arrives
          const newMessage = {
            ...payload.new,
            sent_at: new Date(payload.new.sent_at),
          } as Message;

          // Only add message if it matches the user role filter
          const shouldAdd = userRole === 'client'
            ? newMessage.user_id.startsWith('case-manager')
            : newMessage.user_id.startsWith('client');

          if (shouldAdd && newMessage.user_id !== userId) {
            setMessages(prev => [...prev, newMessage]);
            // Scroll to bottom for new messages
            setTimeout(() => {
              flatListRef.current?.scrollToEnd({ animated: false });
            }, 50);
          }
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      if (subscriptionRef.current) {
        supabase.removeChannel(subscriptionRef.current);
      }
    };
  }, [caseId, userRole, userId]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => {
        flatListRef.current?.scrollToEnd({ animated: false });
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        flatListRef.current?.scrollToEnd({ animated: false });
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const messageDto: CreateMessageDto = {
      case_id: caseId,
      user_id: userId,
      content: newMessage.trim(),
    };

    const sentMessage = await messageService.sendMessage(messageDto);
    if (sentMessage) {
      setMessages(prev => [...prev, sentMessage]);
      setNewMessage('');

      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: false });
      }, 50);
    }
  };

  return (
    <View className="flex-1 bg-gray-950">
      <View className="flex-1">
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              className={`max-w-3/4 m-1 p-3 rounded-lg ${
                item.user_id === userId 
                  ? 'self-end bg-blue-500' 
                  : 'self-start bg-gray-800'
              }`}
            >
              <Text
                className={`text-sm ${
                  item.user_id === userId ? 'text-white' : 'text-gray-200'
                }`}
              >
                {item.content}
              </Text>
              <Text
                className={`text-xs mt-1 opacity-70 ${
                  item.user_id === userId ? 'text-white' : 'text-gray-200'
                }`}
              >
                {item.sent_at instanceof Date 
                  ? item.sent_at.toLocaleTimeString()
                  : new Date(item.sent_at).toLocaleTimeString()}
              </Text>
            </View>
          )}
          contentContainerStyle={{ padding: 16 }}
          onContentSizeChange={() => {
            flatListRef.current?.scrollToEnd({ animated: false });
          }}
          onLayout={() => {
            flatListRef.current?.scrollToEnd({ animated: false });
          }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View className="border-t border-gray-700 bg-gray-900 p-4 pb-6">
          <View className="flex-row gap-2">
            <TextInput
              className="flex-1 min-h-[40px] px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-white"
              value={newMessage}
              onChangeText={setNewMessage}
              placeholder="Type your message..."
              placeholderTextColor="#9CA3AF"
              multiline
            />
            <Button
              onPress={handleSendMessage}
              className="bg-blue-500 rounded-full px-4 py-2"
            >
              <ButtonText>Send</ButtonText>
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Messaging;