import React, { useState, useEffect } from 'react';
import MessageService from '../../lib/services/message-service';
import { Message, CreateMessageDto } from '../../lib/types/message';
import { useLocalSearchParams } from "expo-router";

const Messaging: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messageService = new MessageService();
  const { id: caseId } = useLocalSearchParams(); // Extract `id` parameter

  useEffect(() => {
    const fetchMessages = async () => {
      if (caseId) {
        const fetchedMessages = await messageService.getMessagesByCase(caseId as string);
        if (fetchedMessages) {
          setMessages(fetchedMessages);
        }
      }
    };

    fetchMessages();
  }, [messageService, caseId]);

  const handleSendMessage = async () => {
    if (newMessage.trim() !== '' && caseId) {
      const createMessageDto: CreateMessageDto = {
        case_id: caseId as string,
        user_id: 'your-user-id-here', // Replace with actual user ID logic
        content: newMessage,
      };

      const sentMessage = await messageService.sendMessage(createMessageDto);
      if (sentMessage) {
        setMessages((prevMessages) => [...prevMessages, sentMessage]);
        setNewMessage('');
      }
    }
  };

  return (
    <div className="messaging-container" style={{ padding: '20px' }}>
      <div className="messages-list" style={{ maxHeight: '400px', overflowY: 'scroll', marginBottom: '10px' }}>
        {messages.map((message) => (
          <div key={message.id} style={{ marginBottom: '8px', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}>
            <strong>{message.user_id}:</strong> {message.content}
          </div>
        ))}
      </div>
      <div className="message-input" style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message"
          aria-label="Type your message"
          style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '5px', marginRight: '8px' }}
        />
        <button
          onClick={handleSendMessage}
          style={{ padding: '10px 20px', backgroundColor: '#007BFF', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Messaging;