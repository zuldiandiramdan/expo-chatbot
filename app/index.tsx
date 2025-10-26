import ChatModelSelection from "@/components/ChatModelSelection";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

const logos = {
  deepseek: require("@/assets/images/deepseek_logo.png"),
};

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Start Chat With AI
      </Text>

      <ChatModelSelection
        logoSource={logos.deepseek}
        model="deepseek-ai/DeepSeek-V3-0324"
        text="Deepseek"
        title="Deepseek"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 12,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 200,
    alignItems: "center",
    borderRadius: 16,
    marginBottom: 16,
  },
  cardContent: {
    alignItems: "center",
  },
  cardImage: {
    height: 50,
    width: 50,
  },
  text: {
    textAlign: "center",
    fontWeight: "600",
  },
});
