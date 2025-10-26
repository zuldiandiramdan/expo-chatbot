import ChatInput from "@/components/ChatInput";
import ChatMessageBubble from "@/components/ChatMessageBubble";
import { useChatbot } from "@/hooks/use-chatbot";
import { useKeyboardOffset } from "@/hooks/use-keyboard-offset";
import React from "react";
import { Animated, FlatList, StyleSheet, View } from "react-native";
import { Appbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

interface ChatScreenProps {
  model?: string;
  title?: string;
}

export default function ChatScreen({ model, title }: ChatScreenProps) {
  const { messages, input, setInput, sendMessage } = useChatbot(model);
  const bottomOffset = useKeyboardOffset();

  const headerTitle = title ?? model;

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title={`Chat with ${headerTitle || "Bot"}`} />
      </Appbar.Header>

      <SafeAreaView style={{ flex: 1 }} edges={["left", "right", "bottom"]}>
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          inverted
          renderItem={({ item }) => (
            <View
              style={[
                styles.messageContainer,
                item.fromBot ? styles.botMessage : styles.userMessage,
              ]}
            >
              <ChatMessageBubble message={item.text} fromBot={item.fromBot} />
            </View>
          )}
        />

        <Animated.View style={{ marginBottom: bottomOffset }}>
          <ChatInput
            value={input}
            onChangeText={setInput}
            onSubmit={sendMessage}
          />
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  messageContainer: { padding: 10 },
  botMessage: { alignSelf: "flex-start" },
  userMessage: { alignSelf: "flex-end" },
});
