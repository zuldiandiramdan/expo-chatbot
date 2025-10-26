import React from "react";
import Markdown from "react-native-marked";
import { useTheme } from "react-native-paper";

interface MarkdownViewProps {
  value: string;
  style?: object;
}

export default function MarkdownView({ value, style }: MarkdownViewProps) {
  const theme = useTheme();

  return (
    <Markdown
      value={value}
      flatListProps={{
        style: [{ backgroundColor: "transparent" }, style],
      }}
      styles={{
        text: {
          fontSize: 16,
          lineHeight: 22,
          color: theme.colors.onSurface,
        },
        strong: { fontWeight: "bold", color: theme.colors.onSurface },
        em: { fontStyle: "italic", color: theme.colors.onSurface },
        code: {
          backgroundColor: theme.dark ? "rgba(255,255,255,0.1)" : "#f2f2f2",
          paddingHorizontal: 4,
          borderRadius: 4,
        },
        link: {
          color: theme.dark ? "#90caf9" : "#1e88e5",
        },
      }}
    />
  );
}
