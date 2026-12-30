
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type Message = {
  id: string;
  text: string;
  sender: string;
};

export default function SharedMediaScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const chatName = String(name || 'Contact');

  const [tab, setTab] = useState('Media');
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const savedMessages = await AsyncStorage.getItem(
          `messages_${chatName}`
        );

        if (savedMessages) {
          setMessages(JSON.parse(savedMessages));
        } else {
          setMessages([]);
        }
      } catch (error) {
        console.log('Error loading shared media:', error);
      }
    };

    loadMessages();
  }, [chatName]);

  const links = messages.filter((item) =>
    /https?:\/\/\S+/i.test(item.text)
  );

  const files = messages.filter((item) =>
    /\.(pdf|docx?|pptx?|xlsx?|zip|txt)(\s|$)/i.test(item.text)
  );

  const tabs = ['Media', 'Files', 'Links'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <View>
          <Text style={styles.title}>Shared Media</Text>
          <Text style={styles.subtitle}>{chatName}</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        {tabs.map((item) => (
          <Pressable
            key={item}
            style={[styles.tab, tab === item && styles.activeTab]}
            onPress={() => setTab(item)}
          >
            <Text
              style={[
                styles.tabText,
                tab === item && styles.activeTabText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {tab === 'Media' && (
          <View style={styles.grid}>
           {messages.filter((item) =>
  /\.(jpg|jpeg|png|gif|webp|mp4|mov)(\s|$)/i.test(item.text)
).length > 0 ? (
  messages
    .filter((item) =>
      /\.(jpg|jpeg|png|gif|webp|mp4|mov)(\s|$)/i.test(item.text)
    )
    .map((item) => (
      <View key={item.id} style={styles.mediaItem}>
        <Text style={styles.emoji}>🖼️</Text>
        <Text>{item.text}</Text>
      </View>
    ))
) : (
  <Text style={styles.empty}>No shared media yet</Text>
)}
          </View>
        )}

        {tab === 'Files' && (
          <>
            {files.length > 0 ? (
              files.map((item) => (
                <Text key={item.id} style={styles.item}>
                  📄 {item.text}
                </Text>
              ))
            ) : (
              <Text style={styles.empty}>
                No shared files yet
              </Text>
            )}
          </>
        )}

        {tab === 'Links' && (
          <>
            {links.length > 0 ? (
              links.map((item) => (
                <Text key={item.id} style={styles.item}>
                  🔗 {item.text}
                </Text>
              ))
            ) : (
              <Text style={styles.empty}>
                No shared links yet
              </Text>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  header: {
    height: 65,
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
  subtitle: {
    color: '#888',
    fontSize: 12,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
  },
  tab: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#229ED9',
  },
  tabText: {
    color: '#777',
    fontWeight: 'bold',
  },
  activeTabText: {
    color: '#229ED9',
  },
  content: {
    padding: 10,
    flexGrow: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  mediaItem: {
    width: '31%',
    aspectRatio: 1,
    margin: '1%',
    backgroundColor: '#DCEAF3',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  emoji: {
    fontSize: 42,
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 2,
    color: '#333',
    fontSize: 15,
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30,
    fontSize: 15,
  },
});
