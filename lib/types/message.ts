// lib/types/message.ts

export interface Message {
  id: string; // uuid
  case_id: string;
  user_id: string;
  content: string;
  sent_at: Date;
}

export interface CreateMessageDto {
  case_id: string;
  user_id: string;
  content: string;
}
