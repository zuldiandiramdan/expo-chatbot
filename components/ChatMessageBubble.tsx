import React from "react";
import { StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import MarkdownView from "./MarkdownView";

interface ChatMessageBubbleProps {
  message: string;
  fromBot?: boolean;
}

export default function ChatMessageBubble(props: ChatMessageBubbleProps) {
  return (
    <Card style={[styles.card, props.fromBot ? styles.botCard : styles.userCard]}>
      <Card.Content>
        <MarkdownView value={props.message} />
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    maxWidth: "80%",
    marginVertical: 4,
  },
  botCard: {
    backgroundColor: "#E5E7EB", // gray-200
  },
  userCard: {
    backgroundColor: "#3B82F6", // blue-500
  },
  botText: {
    color: "#000",
  },
  userText: {
    color: "#fff",
  },
});
