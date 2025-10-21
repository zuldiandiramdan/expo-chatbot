import React from 'react';
import { Bubble, BubbleProps, IMessage } from 'react-native-gifted-chat';

export default function ChatMessageBubble(props: BubbleProps<IMessage>) {
  return (
    <Bubble
      {...props}
      wrapperStyle={{
        right: { backgroundColor: '#0078fe' },
        left: { backgroundColor: '#e5e5ea' },
      }}
      textStyle={{
        right: { color: '#fff' },
        left: { color: '#000' },
      }}
    />
  );
}
