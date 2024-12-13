// lib/services/message-service.ts


import { supabase } from "../supabase";
import { CreateMessageDto, Message } from "../types/message";

class MessageService {
  async sendMessage(data: CreateMessageDto): Promise<Message | null> {
    const { data: message, error } = await supabase
      .from('messages')
      .insert([data])
      .select()
      .single();
      
    if (error) {
      console.error('Error sending message:', error);
      return null;
    }

    return message as Message;
  }
  async getMessagesByCase(case_id: string): Promise<Message[] | null> {
    const { data : messages, error } = await supabase
      .from('messages')
      .select('*')
      .eq('case_id', case_id)
      .order('sent_at', { ascending: true});
    if (error) {
      console.error('Error fetching messages:', error)
      return null;
    }
    return messages as Message[];

  }
}
export default MessageService;
