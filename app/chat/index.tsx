import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  FlatList,
  Keyboard,
  StyleSheet,
  TextInput,
  View
} from "react-native";
import { Appbar, Card, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hello! I'm ChatBot 🤖", fromBot: true },
  ]);
  const [input, setInput] = useState("");

  const bottomOffset = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const keyboardShow = Keyboard.addListener("keyboardWillShow", (e) => {
      Animated.timing(bottomOffset, {
        toValue: e.endCoordinates.height,
        duration: e.duration || 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    });

    const keyboardHide = Keyboard.addListener("keyboardWillHide", (e) => {
      Animated.timing(bottomOffset, {
        toValue: 0,
        duration: e.duration || 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    });

    // Android fallback (uses keyboardDidShow/Hide)
    const keyboardShowAndroid = Keyboard.addListener("keyboardDidShow", (e) => {
      Animated.timing(bottomOffset, {
        toValue: e.endCoordinates.height,
        duration: 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    });
    const keyboardHideAndroid = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(bottomOffset, {
        toValue: 0,
        duration: 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start();
    });

    return () => {
      keyboardShow.remove();
      keyboardHide.remove();
      keyboardShowAndroid.remove();
      keyboardHideAndroid.remove();
    };
  }, [bottomOffset]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now().toString(), text: input, fromBot: false };
    setMessages((prev) => [newMsg, ...prev]);
    setInput("");

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        { id: Date.now().toString(), text: "This is a reply.", fromBot: true },
        ...prev,
      ]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Chat with Bot" />
      </Appbar.Header>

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
            <Card>
              <Card.Content>
                <Text>{item.text}</Text>
              </Card.Content>
            </Card>
          </View>
        )}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "flex-end" }}
      />

      <Animated.View style={[styles.inputContainer, { marginBottom: bottomOffset }]}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          placeholderTextColor="#888"
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  messageContainer: {
    padding: 10,
  },
  botMessage: {
    alignSelf: "flex-start",
  },
  userMessage: {
    alignSelf: "flex-end",
  },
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
