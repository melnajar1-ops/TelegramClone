import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { router, useLocalSearchParams } from 'expo-router';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function ChatDetailsScreen() {
  const { name } = useLocalSearchParams();
  const [message, setMessage] = useState('');

const [messages, setMessages] = useState<
  { id: string; text: string; sender: string }[]
>([]);


useEffect(() => {
  const loadMessages = async () => {
    try {
      const savedMessages = await AsyncStorage.getItem(
        `messages_${name}`
      );

      console.log('Saved messages:', savedMessages);

      if (savedMessages !== null) {
        setMessages(JSON.parse(savedMessages));
      } else {
        const initialMessages = [
          { id: '1', text: 'Hello! 👋', sender: 'them' },
          { id: '2', text: 'Hi! How are you?', sender: 'me' },
        ];

        setMessages(initialMessages);

        await AsyncStorage.setItem(
          `messages_${name}`,
          JSON.stringify(initialMessages)
        );
      }
    } catch (error) {
      console.log('Error loading messages:', error);
    }
  };

  loadMessages();
}, [name]);


 
const sendMessage = async () => {
  if (message.trim() === '') return;

  const updatedMessages = [
    ...messages,
    {
      id: Date.now().toString(),
      text: message,
      sender: 'me',
    },
  ];

  setMessages(updatedMessages);

  try {
    await AsyncStorage.setItem(
      `messages_${name}`,
      JSON.stringify(updatedMessages)
    );
  } catch (error) {
    console.log('Error saving messages:', error);
  }

  setMessage('');
};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <View>
<Pressable
  onPress={() => {
    const chatName = String(name);

    const isGroup =
      chatName === 'Family Group' ||
      chatName === 'Work Group' ||
      chatName.includes('Group');

    router.push({
      pathname: isGroup ? '/group-info' : '/contact-profile',
      params: { name: chatName },
    });
  }}
>
  <Text style={styles.name}>{String(name)}</Text>
</Pressable>          <Text style={styles.status}>online</Text>
        </View>
      </View>

      <ScrollView style={styles.messages}>
        {messages.map((item) => (
          <View
            key={item.id}
            style={[
              styles.messageBubble,
              item.sender === 'me' ? styles.myMessage : styles.theirMessage,
            ]}
          >
            <Text style={styles.messageText}>{item.text}</Text>
            {item.sender === 'me' && (
  <Text style={{ color: '#229ED9', textAlign: 'right' }}>
    ✓✓
  </Text>
)}
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Message"
          value={message}
          onChangeText={setMessage}
        />
        <Pressable style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>➤</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E9F0F5' },
  header: {
    height: 65,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  back: { fontSize: 35, color: '#229ED9', marginRight: 18 },
  name: { fontSize: 18, fontWeight: 'bold', color: '#222' },
  status: { fontSize: 12, color: '#229ED9', marginTop: 3 },
  messages: { flex: 1, padding: 15 },
  messageBubble: {
    padding: 12,
    borderRadius: 15,
    marginVertical: 5,
    maxWidth: '80%',
  },
myMessage: {
  backgroundColor: '#CFE9FF',
  alignSelf: 'flex-end',
},  theirMessage: { backgroundColor: '#FFFFFF', alignSelf: 'flex-start' },
  messageText: { fontSize: 16, color: '#222' },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 45,
  },
  sendButton: {
    backgroundColor: '#229ED9',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sendText: { color: '#FFFFFF', fontSize: 20 },
});
