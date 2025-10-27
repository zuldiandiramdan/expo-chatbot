import { InferenceClient } from "@huggingface/inference";
import { useEffect, useState } from "react";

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
  const [isResponding, setIsResponding] = useState(false);
  const [typingId, setTypingId] = useState<string | null>(null);

  const client = new InferenceClient(process.env.EXPO_PUBLIC_HF_TOKEN);

  // Animated “...” while waiting
  useEffect(() => {
    if (!typingId) return;
    let step = 0;
    const interval = setInterval(() => {
      const dots = ".".repeat((step % 3) + 1);
      step++;
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === typingId ? { ...msg, text: dots } : msg
        )
      );
    }, 400);
    return () => clearInterval(interval);
  }, [typingId]);

  async function sendMessage() {
    if (!modelValid || !input.trim() || isResponding) return;

    // user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      fromBot: false,
    };
    setMessages((prev) => [userMsg, ...prev]);
    setInput("");

    // bot placeholder
    const botId = (Date.now() + 1).toString();
    setMessages((prev) => [
      { id: botId, text: ".", fromBot: true },
      ...prev,
    ]);
    setTypingId(botId);
    setIsResponding(true);

    try {
      const result = await client.chatCompletion({
        provider: "auto",
        model,
        messages: [
          { role: "system", content: "You are a helpful AI assistant." },
          ...messages
            .slice()
            .reverse()
            .map((msg) => ({
              role: msg.fromBot ? "assistant" : "user",
              content: msg.text,
            })),
          { role: "user", content: input },
        ],
      });

      // Extract model reply
      const reply =
        result?.choices?.[0]?.message?.content ??
        "⚠️ No response from model.";

      // replace typing with real message
      setTypingId(null);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botId ? { ...msg, text: reply } : msg
        )
      );
    } catch (err) {
      console.error("❌ Chat error:", err);
      setTypingId(null);
      setMessages((prev) => [
        {
          id: Date.now().toString(),
          text: "⚠️ Failed to connect to Hugging Face service.",
          fromBot: true,
        },
        ...prev,
      ]);
    } finally {
      setIsResponding(false);
    }
  }

  return { messages, input, setInput, sendMessage, modelValid, isResponding };
}
