import { sendMessagetoBotApi } from "@/services/chatbotService";
import { InferenceClient } from "@huggingface/inference";
import { useState } from "react";

export interface ChatMessage {
  id: string;
  text: string;
  fromBot: boolean;
}

export function useChatbot(model?: string) {
  const modelValid = !!model && model.trim().length > 0;
  const [messages, setMessages] = useState<ChatMessage[]>([
    modelValid
      ? {
          id: "1",
          text: `Hello! I'm ChatBot 🤖 using ${model} model`,
          fromBot: true,
        }
      : {
          id: "1",
          text: "⚠️ Error: Missing or invalid model configuration.",
          fromBot: true,
        },
  ]);

  const [input, setInput] = useState("");
  const client = new InferenceClient(process.env.EXPO_PUBLIC_HF_TOKEN);

  async function sendMessage() {
    if (!modelValid) return;
    if (!input.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      fromBot: false,
    };
    setMessages((prev) => [newMsg, ...prev]);
    setInput("");

    const chatCompletion = await sendMessagetoBotApi(client, model, input);
    if (chatCompletion) {
      const botReply = chatCompletion.choices[0].message.content;

      setMessages((prev) => [
        {
          id: Date.now().toString(),
          text: botReply ?? "Error Fetching Response",
          fromBot: true,
        },
        ...prev,
      ]);
    } else {
      setMessages((prev) => [
        {
          id: Date.now().toString(),
          text: "Failed to connect to chatbot service",
          fromBot: true,
        },
        ...prev,
      ]);
    }
  }

  return { messages, input, setInput, sendMessage, modelValid };
}
