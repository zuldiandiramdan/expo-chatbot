import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

interface ChatInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export default function ChatInput({
  value,
  onChangeText,
  onSubmit,
  disabled,
}: ChatInputProps) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={[styles.input, disabled && { opacity: 0.5 }]}
        value={value}
        onChangeText={onChangeText}
        placeholder="Type a message..."
        placeholderTextColor="#888"
        onSubmitEditing={onSubmit}
        returnKeyType="send"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    color: "#000",
  },
});
