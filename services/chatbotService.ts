import { InferenceClient } from "@huggingface/inference";
import type { ChatCompletionOutput } from "@huggingface/tasks";

export async function sendMessagetoBotApi(
  client: InferenceClient,
  model: string | undefined,
  userInput: string | undefined
): Promise<ChatCompletionOutput | null> {
  try {
    const chatCompletion = await client.chatCompletion({
      model,
      messages: [
        {
          role: "user",
          content: userInput,
        },
      ],
    });

    return chatCompletion;
  } catch (error) {
    console.error("Error calling chatbot API:", error);
    return null;
  }
}
