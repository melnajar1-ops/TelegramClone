
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

type Channel = {
  id: string;
  name: string;
  description: string;
  posts: string[];
};

export default function NewChannelScreen() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const createChannel = async () => {
    const channelName = name.trim();

    if (!channelName) {
      Alert.alert('Channel Name', 'Please enter a channel name.');
      return;
    }

    setIsSaving(true);

    try {
      const saved = await AsyncStorage.getItem('channels');
      const channels: Channel[] = saved ? JSON.parse(saved) : [];

      const alreadyExists = channels.some(
        (channel) =>
          channel.name.toLowerCase() === channelName.toLowerCase()
      );

      if (alreadyExists) {
        Alert.alert('Channel Exists', 'This channel name already exists.');
        return;
      }

      const newChannel: Channel = {
        id: Date.now().toString(),
        name: channelName,
        description: description.trim(),
        posts: [],
      };

      await AsyncStorage.setItem(
        'channels',
        JSON.stringify([...channels, newChannel])
      );

      router.replace('/explore');
    } catch (error) {
      console.log('Error creating channel:', error);
      Alert.alert('Error', 'Could not create the channel. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>New Channel</Text>
      </View>

      <Text style={styles.avatar}>📢</Text>

      <TextInput
        style={styles.input}
        placeholder="Channel name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Description (optional)"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Pressable
        style={[styles.button, isSaving && { opacity: 0.6 }]}
        onPress={createChannel}
        disabled={isSaving}
      >
        <Text style={styles.buttonText}>
          {isSaving ? 'Creating...' : 'Create Channel'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
    padding: 20,
  },
  header: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  back: {
    fontSize: 32,
    color: '#229ED9',
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  avatar: {
    fontSize: 65,
    textAlign: 'center',
    marginVertical: 35,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  description: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
