// app/templates/messaging.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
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
import { Box } from '@/components/ui/box';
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
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.mainContainer}>
        <View style={styles.messagesContainer}>
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.messageBox,
                  item.user_id === userId
                    ? styles.sentMessage
                    : styles.receivedMessage,
                ]}
              >
                <Text 
                  style={[
                    styles.messageText,
                    item.user_id === userId
                      ? styles.sentMessageText
                      : styles.receivedMessageText,
                  ]}
                >
                  {item.content}
                </Text>
                <Text 
                  style={[
                    styles.timeText,
                    item.user_id === userId
                      ? styles.sentTimeText
                      : styles.receivedTimeText,
                  ]}
                >
                  {item.sent_at instanceof Date 
                    ? item.sent_at.toLocaleTimeString()
                    : new Date(item.sent_at).toLocaleTimeString()}
                </Text>
              </View>
            )}
            contentContainerStyle={styles.flatListContent}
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
          style={styles.keyboardAvoidingView}
        >
          <View style={styles.inputWrapper}>
            <Box style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={newMessage}
                onChangeText={setNewMessage}
                placeholder="Type your message..."
                placeholderTextColor="#999"
                multiline
              />
              <Button
                size="md"
                variant="solid"
                action="positive"
                onPress={handleSendMessage}
              >
                <ButtonText>Send</ButtonText>
              </Button>
            </Box>
          </View>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  messagesContainer: {
    flex: 1,
    marginBottom: Platform.OS === 'ios' ? height * 0.08 : height * 0.06,
  },
  flatListContent: {
    paddingVertical: height * 0.01,
    paddingHorizontal: width * 0.04,
  },
  keyboardAvoidingView: {
    width: '100%',
  },
  inputWrapper: {
    backgroundColor: '#f2f2f2',
    borderTopWidth: 1,
    borderColor: '#ccc',
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: height * 0.015,
    paddingBottom: Platform.OS === 'ios' ? height * 0.03 : height * 0.015,
  },
  input: {
    flex: 1,
    minHeight: height * 0.05,
    maxHeight: height * 0.15,
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.01,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: width * 0.05,
    backgroundColor: '#fff',
    marginRight: width * 0.03,
    fontSize: width * 0.04,
  },
  messageBox: {
    maxWidth: width * 0.75,
    padding: width * 0.03,
    marginVertical: height * 0.005,
    borderRadius: width * 0.02,
  },
  sentMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
    marginRight: width * 0.02,
  },
  receivedMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E5EA',
    marginLeft: width * 0.02,
  },
  messageText: {
    fontSize: width * 0.04,
  },
  sentMessageText: {
    color: '#fff',
  },
  receivedMessageText: {
    color: '#000',
  },
  timeText: {
    fontSize: width * 0.03,
    marginTop: height * 0.005,
    opacity: 0.7,
  },
  sentTimeText: {
    color: '#fff',
  },
  receivedTimeText: {
    color: '#000',
  },
});

export default Messaging;