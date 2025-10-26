import ChatScreen from "@/screens/ChatScreen";
import { useLocalSearchParams } from "expo-router";

export default function ChatModelPage() {
  const { model, title } = useLocalSearchParams<{
    model?: string;
    title?: string;
  }>();

  return <ChatScreen model={model} title={title} />;
}
