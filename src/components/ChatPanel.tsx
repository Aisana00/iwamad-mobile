import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../context/AuthContext';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

type Props = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({ eventId, eventTitle }: Props) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [text, setText] = useState('');
  const trimmed = text.trim();

  useEffect(() => {
    askNotificationPermission();
  }, []);

  function handleSend() {
    if (trimmed.length === 0) {
      return;
    }
    sendMessage(eventId, trimmed);
    setText('');
  }

  const newestFirst = [...messages].reverse();

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Live chat</Text>

      {user ? (
        <>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Write a message"
            maxLength={200}
          />

          <Pressable
            onPress={handleSend}
            disabled={trimmed.length === 0}
            style={({ pressed }) => [
              styles.button,
              trimmed.length === 0 && styles.buttonDisabled,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable
          onPress={() => router.push('/login')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && <Text style={styles.status}>Connecting</Text>}
      {status === 'error' && <Text style={styles.error}>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && (
        <Text style={styles.status}>No messages yet</Text>
      )}

      {newestFirst.map((m) => (
        <Text key={m.id} style={styles.message}>
          {m.author}: {m.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginTop: 16, gap: 8 },
  heading: { fontSize: 20, fontWeight: 'bold' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  buttonDisabled: { backgroundColor: '#9ca3af' },
  buttonPressed: { backgroundColor: '#1d4ed8' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  status: { fontSize: 14, color: '#777' },
  error: { fontSize: 14, color: '#b91c1c' },
  message: { fontSize: 16 },
});