
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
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

const defaultChannels: Channel[] = [
  {
    id: 'telegram-news',
    name: 'Telegram News',
    description: 'Official Telegram news and updates',
    posts: [],
  },
  {
    id: 'technology-world',
    name: 'Technology World',
    description: 'Latest technology news',
    posts: [],
  },
  {
    id: 'daily-news',
    name: 'Daily News',
    description: 'Daily news and updates',
    posts: [],
  },
  {
    id: 'programming',
    name: 'Programming',
    description: 'Programming tips and information',
    posts: [],
  },
];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [channels, setChannels] = useState<Channel[]>(defaultChannels);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadChannels = async () => {
        try {
          const saved = await AsyncStorage.getItem('channels');
         const customChannels: Channel[] = saved ? JSON.parse(saved) : [];

const combined = defaultChannels.map((defaultChannel) => {
  const savedChannel = customChannels.find(
    (item) => item.id === defaultChannel.id
  );

  return savedChannel
    ? {
        ...defaultChannel,
        ...savedChannel,
        posts: savedChannel.posts || [],
      }
    : defaultChannel;
});

customChannels.forEach((channel) => {
  const exists = combined.some(
    (item) => item.id === channel.id || item.name === channel.name
  );

  if (!exists) {
    combined.push(channel);
  }
});

await AsyncStorage.setItem('channels', JSON.stringify(combined));

if (active) setChannels(combined);
        } catch (error) {
          console.log('Error loading channels:', error);
        }
      };

      loadChannels();

      return () => {
        active = false;
      };
    }, [])
  );

  const filteredChannels = channels.filter((channel) =>
    channel.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Explore</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search channels"
        value={search}
        onChangeText={setSearch}
      />

      <Pressable
        style={styles.newChannel}
        onPress={() => router.push('/new-channel')}
      >
        <Text style={styles.newChannelText}>＋ New Channel</Text>
      </Pressable>

      <Text style={styles.section}>CHANNELS</Text>

      <ScrollView>
        {filteredChannels.map((channel) => (
          <Pressable
            key={channel.id}
            style={styles.channel}
            onPress={() =>
              router.push({
                pathname: '/channel-details',
                params: { id: channel.id },
              })
            }
          >
            <Text style={styles.avatar}>📢</Text>

            <View style={styles.channelInfo}>
              <Text style={styles.channelName}>{channel.name}</Text>
              <Text style={styles.description}>
                {channel.description || 'No description'}
              </Text>
            </View>
          </Pressable>
        ))}

        {filteredChannels.length === 0 && (
          <Text style={styles.empty}>No channels found</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6F8' },
  header: {
    height: 58,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  back: { fontSize: 32, color: '#229ED9', marginRight: 20 },
  title: { fontSize: 21, fontWeight: 'bold', color: '#229ED9' },
  search: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    padding: 13,
    borderRadius: 10,
    fontSize: 15,
  },
  newChannel: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
  },
  newChannelText: { color: '#229ED9', fontSize: 16, fontWeight: 'bold' },
  section: { color: '#888', padding: 14, fontSize: 13 },
  channel: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 1,
  },
  avatar: { fontSize: 32, marginRight: 15 },
  channelInfo: { flex: 1 },
  channelName: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  description: { color: '#888', marginTop: 5, fontSize: 13 },
  empty: { textAlign: 'center', color: '#888', marginTop: 30 },
});
