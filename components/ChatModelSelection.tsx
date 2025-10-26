import { Image } from "expo-image";
import { router } from "expo-router";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Card, Text } from "react-native-paper";

interface ChatModelSelectionProps {
  text: string;
  logoSource: string;
  model: string;
  title: string;
}

export default function ChatModelSelection(params: ChatModelSelectionProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={() =>
        router.push({
          pathname: "/chat",
          params: {
            model: params.model,
            title: params.title,
          },
        })
      }
    >
      <Card style={styles.card} mode="elevated">
        <Card.Content style={styles.cardContent}>
          <Image
            style={styles.cardImage}
            source={params.logoSource}
            contentFit="contain"
          />

          <Text variant="titleMedium" style={styles.cardText}>
            {params.text}
          </Text>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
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
  cardText: {
    textAlign: "center",
    fontWeight: "600",
  },
});
