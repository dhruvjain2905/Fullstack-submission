// lib/services/message-service.ts

import { supabase } from "../supabase";
import { CreateMessageDto, Message } from "../types/message";

class MessageService {
  async sendMessage(data: CreateMessageDto): Promise<Message | null> {
    const { data: message, error } = await supabase
      .from("messages")
      .insert([
        {
          ...data,
          sent_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error sending message:", error);
      return null;
    }

    return {
      ...message,
      sent_at: new Date(message.sent_at),
    } as Message;
  }
  async getAllMessages(userId: string): Promise<Message[] | null> {
    const { data: messages, error } = await supabase
      .from("messages")
      .select("*")
      .or(`sender_user_id.eq.${userId},recipient_user_id.eq.${userId}`)
      .order("sent_at", { ascending: true });

    if (error) {
      console.error("Error fetching messages:", error);
      return null;
    }

    return messages.map((message) => ({
      ...message,
      sent_at: new Date(message.sent_at),
    })) as Message[];
  }
}
export default MessageService;
