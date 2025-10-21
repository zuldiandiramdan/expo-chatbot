export async function getBotReply(userMessage: string): Promise<string> {
  const msg = userMessage.toLowerCase().trim();

  if (msg.includes('hello') || msg.includes('hi')) return 'Hey there! 👋';
  if (msg.includes('help')) return 'Sure! What do you need help with?';
  if (msg.includes('time')) return `It’s ${new Date().toLocaleTimeString()}`;
  if (msg.includes('bye')) return 'Goodbye! 👋 Take care!';

  return 'Sorry, I didn’t understand that 🤔';
}
