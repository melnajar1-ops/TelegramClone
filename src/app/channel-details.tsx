
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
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

export default function ChannelDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [channel, setChannel] = useState<Channel | null>(null);
  const [post, setPost] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const loadChannel = async () => {
      try {
        setIsLoading(true);

        const saved = await AsyncStorage.getItem('channels');
        const channels: Channel[] = saved ? JSON.parse(saved) : [];

        setChannel(
          channels.find((item) => item.id === String(id)) || null
        );
      } catch (error) {
        console.log('Error loading channel:', error);
        Alert.alert('Error', 'Could not load channel.');
      } finally {
        setIsLoading(false);
      }
    };

    loadChannel();
  }, [id]);

  const addPost = async () => {
    const postText = post.trim();

    if (!postText || !channel || isPosting) return;

    setIsPosting(true);

    try {
      const saved = await AsyncStorage.getItem('channels');
      const channels: Channel[] = saved ? JSON.parse(saved) : [];

      const updatedChannel: Channel = {
        ...channel,
        posts: [...(channel.posts || []), postText],
      };

      const updatedChannels = channels.map((item) =>
        item.id === channel.id ? updatedChannel : item
      );

      await AsyncStorage.setItem(
        'channels',
        JSON.stringify(updatedChannels)
      );

      setChannel(updatedChannel);
      setPost('');
    } catch (error) {
      console.log('Error saving post:', error);
      Alert.alert('Error', 'Could not save the post.');
    } finally {
      setIsPosting(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>Loading channel...</Text>
      </View>
    );
  }

  if (!channel) {
    return (
      <View style={styles.container}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.empty}>Channel not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>{channel.name}</Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.avatar}>📢</Text>

        <Text style={styles.name}>{channel.name}</Text>

        <Text style={styles.description}>
          {channel.description || 'No description'}
        </Text>

        <Text style={styles.section}>Posts</Text>

        {(channel.posts || []).map((item, index) => (
          <View key={index} style={styles.post}>
            <Text style={styles.postText}>{item}</Text>
          </View>
        ))}

        {(channel.posts || []).length === 0 && (
          <Text style={styles.empty}>No posts yet</Text>
        )}
      </ScrollView>

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          placeholder="Write a channel post"
          value={post}
          onChangeText={setPost}
          multiline
        />

        <Pressable
          onPress={addPost}
          style={[styles.send, isPosting && { opacity: 0.6 }]}
          disabled={isPosting}
        >
          <Text style={styles.sendText}>
            {isPosting ? '...' : 'Post'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  header: {
    height: 58,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  back: {
    fontSize: 32,
    color: '#229ED9',
    marginRight: 20,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  content: {
    padding: 16,
  },
  avatar: {
    fontSize: 55,
    textAlign: 'center',
    marginTop: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    color: '#222',
  },
  description: {
    textAlign: 'center',
    color: '#777',
    marginTop: 8,
    marginBottom: 25,
  },
  section: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#229ED9',
    marginBottom: 10,
  },
  post: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
  },
  postText: {
    fontSize: 15,
    color: '#333',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 25,
  },
  composer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#FFFFFF',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    padding: 12,
    borderRadius: 8,
    maxHeight: 100,
  },
  send: {
    backgroundColor: '#229ED9',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  sendText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
