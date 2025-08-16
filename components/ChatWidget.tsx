"use client"
import { useEffect } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

const ChatWidget = () => {
  useEffect(() => {
    createChat({
        webhookUrl: 'https://gibbon-destined-airedale.ngrok-free.app/webhook/e9dc93c6-9341-47a4-b389-ba4d90bc3416/chat',
        initialMessages: [
            'Hi there! 👋',
            'My name is Bisrat. How can I assist you today?'
        ],
       
      });
  }, []);

  return null;
};

export default ChatWidget;
