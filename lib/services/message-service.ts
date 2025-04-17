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
  async getAllMessages(
    senderUserId: string,
    recipientUserId: string
  ): Promise<Message[] | null> {
    const { data: messages, error } = await supabase
      .from("messages")
      .select("*")
      .or(
        `and(sender_user_id.eq.${senderUserId},recipient_user_id.eq.${recipientUserId}),` +
          `and(sender_user_id.eq.${recipientUserId},recipient_user_id.eq.${senderUserId})`
      )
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

  async getLatestMessage(clientId: string, caseManagerId: string) {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .or(`sender_user_id.eq.${clientId},recipient_user_id.eq.${clientId}`)
      .or(
        `sender_user_id.eq.${caseManagerId},recipient_user_id.eq.${caseManagerId}`
      )
      .order("sent_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error("Error fetching latest message:", error);
      throw error;
    }

    return data[0] || null;
  }
}
export default MessageService;
