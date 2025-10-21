import { Image } from "expo-image";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, Text } from "react-native-paper";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>Start Chat With AI</Text>
      
      <TouchableOpacity activeOpacity={0.5}>
        <Card style={styles.card} mode="elevated">
          <Card.Content style={styles.cardContent}>
            <Image
              style={styles.cardImage}
              source={require("@/assets/images/chatgpt_logo.svg")}
            />

            <Text variant="titleMedium" style={styles.text}>
              ChatGPT
            </Text>
          </Card.Content>
        </Card>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  title:{
    marginBottom: 12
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
    marginBottom: 16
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
