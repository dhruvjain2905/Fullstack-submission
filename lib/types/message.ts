// lib/types/message.ts

export interface Message {
  id: string; // uuid
  case_id: string;
  user_id: string;
  content: string;
  sent_at: Date;
  is_read: boolean;
}

export interface CreateMessageDto {
  sender_user_id: string;
  recipient_user_id: string;
  content: string;
}
