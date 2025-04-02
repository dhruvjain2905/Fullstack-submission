import MessageService from './message-service';
import { CreateMessageDto } from '../types/message';

(async () => {
  const messageService = new MessageService();

  // Test the `sendMessage` method
  const newMessage: CreateMessageDto = {
    case_id: 'sample-case-id',  // Replace with a valid case ID if needed
    user_id: 'sample-user-id',  // Replace with a valid user ID if needed
    content: 'Hello, this is a test message!',
  };

  try {
    const sentMessage = await messageService.sendMessage(newMessage);
    console.log('Sent Message:', sentMessage);
  } catch (error) {
    console.error('Error sending message:', error);
  }

  // Test the `getMessagesByCase` method
  try {
    const caseId = 'sample-case-id'; // Replace with an actual case ID
    const messages = await messageService.getMessagesByCase(caseId);
    console.log(`Messages for case ${caseId}:`, messages);
  } catch (error) {
    console.error('Error fetching messages by case:', error);
  }
})();