import { useCallback, useEffect, useState } from 'react';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import { getBotReply } from '../services/chatbotService';

export function useChatBot() {
  const [messages, setMessages] = useState<IMessage[]>([]);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Hi there! 👋 I’m your assistant. How can I help you today?',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'ChatBot',
          avatar: 'https://i.pravatar.cc/150?img=3',
        },
      },
    ]);
  }, []);

  const onSend = useCallback(async (newMessages: IMessage[] = []) => {
    setMessages((prev) => GiftedChat.append(prev, newMessages));

    const userText = newMessages[0]?.text ?? '';
    const reply = await getBotReply(userText);

    const botMessage: IMessage = {
      _id: Math.random().toString(36).substring(7),
      text: reply,
      createdAt: new Date(),
      user: {
        _id: 2,
        name: 'ChatBot',
        avatar: 'https://i.pravatar.cc/150?img=3',
      },
    };

    setTimeout(() => {
      setMessages((prev) => GiftedChat.append(prev, [botMessage]));
    }, 600);
  }, []);

  return { messages, onSend };
}
