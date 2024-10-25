import { CreateMessageDto, Message } from "../types/message";

class MessageService {
  sendMessage(data: CreateMessageDto): Promise<Message>;
  getMessagesByCase(case_id: string): Promise<Message[]>;
}
