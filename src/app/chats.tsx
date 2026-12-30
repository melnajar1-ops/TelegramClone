
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

type Chat = {
  name: string;
  message: string;
  time: string;
  avatar: string;
  unread: string;
};

const defaultChats: Chat[] = [
  { name: 'Ahmed', message: 'Hello! How are you?', time: '12:30', avatar: '👨', unread: '2' },
  { name: 'Family Group', message: 'Mom: Good morning ❤️', time: '11:45', avatar: '👨‍👩‍👧‍👦', unread: '5' },
  { name: 'Mohammed', message: 'See you tomorrow!', time: '10:20', avatar: '🙂', unread: '' },
  { name: 'Work Group', message: 'Meeting at 3 PM', time: 'Yesterday', avatar: '💼', unread: '3' },
  { name: 'Sara', message: 'Thank you 😊', time: 'Yesterday', avatar: '👩', unread: '' },
];

export default function ChatsScreen() {
  const [search, setSearch] = useState('');
  const [chatList, setChatList] = useState<Chat[]>(defaultChats);
  const [deletedChats, setDeletedChats] = useState<Chat[]>([]);
  const [readChats, setReadChats] = useState<string[]>([]);
  const [lastMessages, setLastMessages] = useState<Record<string, string>>({});

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadChats = async () => {
        try {
          const savedChats = await AsyncStorage.getItem('saved_chats');
          const savedGroups = await AsyncStorage.getItem('groups');
          const savedDeleted = await AsyncStorage.getItem('deleted_chats');
          const savedRead = await AsyncStorage.getItem('read_chats');

          const baseChats: Chat[] = savedChats
            ? JSON.parse(savedChats)
            : defaultChats;

          const groups = savedGroups
            ? JSON.parse(savedGroups)
            : [];

          const deleted: Chat[] = savedDeleted
            ? JSON.parse(savedDeleted)
            : [];

          const read: string[] = savedRead
            ? JSON.parse(savedRead)
            : [];

          const groupChats: Chat[] = groups.map((group: any) => ({
            name: group.name,
            message: `${(group.members || []).length} members`,
            time: 'New',
            avatar: '👥',
            unread: '',
          }));

          const combinedChats = [...baseChats];

          groupChats.forEach((group) => {
            const alreadyExists = combinedChats.some(
              (chat) => chat.name === group.name
            );

            const wasDeleted = deleted.some(
              (chat) => chat.name === group.name
            );

            if (!alreadyExists && !wasDeleted) {
              combinedChats.push(group);
            }
          });

          const updatedMessages: Record<string, string> = {};

          for (const chat of combinedChats) {
            const saved = await AsyncStorage.getItem(
              `messages_${chat.name}`
            );

            if (saved) {
              const parsed = JSON.parse(saved);

              if (Array.isArray(parsed) && parsed.length > 0) {
                updatedMessages[chat.name] =
                  parsed[parsed.length - 1].text;
              }
            }
          }

          if (active) {
            setChatList(combinedChats);
            setDeletedChats(deleted);
            setReadChats(read);
            setLastMessages(updatedMessages);
          }
        } catch (error) {
          console.log('Error loading chats:', error);
        }
      };

      loadChats();

      return () => {
        active = false;
      };
    }, [])
  );

  const filteredChats = chatList.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  const deleteChat = async (chat: Chat) => {
    const updatedChats = chatList.filter(
      (item) => item.name !== chat.name
    );

    const updatedDeletedChats = [
      ...deletedChats.filter((item) => item.name !== chat.name),
      chat,
    ];

    setChatList(updatedChats);
    setDeletedChats(updatedDeletedChats);

    await AsyncStorage.setItem(
      'saved_chats',
      JSON.stringify(updatedChats)
    );

    await AsyncStorage.setItem(
      'deleted_chats',
      JSON.stringify(updatedDeletedChats)
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.push('/explore')}>
          <Text style={styles.menu}>☰</Text>
        </Pressable>

        <Text style={styles.title}>Telegram</Text>

        <Pressable onPress={() => router.push('/deleted-chats')}>
          <Text style={styles.deleted}>🗑️ المحذوفة</Text>
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          placeholder="Search"
          placeholderTextColor="#888"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView>
        {filteredChats.map((chat) => (
          <View key={chat.name} style={styles.chatRow}>
            <Pressable
              style={styles.chatMain}
              onPress={async () => {
       const updatedReadChats = [
  ...new Set([...readChats, chat.name]),
];

const updatedChats = chatList.map((item) =>
  item.name === chat.name
    ? { ...item, unread: '' }
    : item
);

setReadChats(updatedReadChats);
setChatList(updatedChats);

await AsyncStorage.setItem(
  'read_chats',
  JSON.stringify(updatedReadChats)
);

await AsyncStorage.setItem(
  'saved_chats',
  JSON.stringify(updatedChats)
);

                router.push({
                  pathname: '/chat-details',
                  params: { name: chat.name },
                });
              }}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{chat.avatar}</Text>
              </View>

              <View style={styles.chatInfo}>
                <View style={styles.chatTop}>
                  <Text style={styles.chatName}>{chat.name}</Text>
                  <Text style={styles.time}>{chat.time}</Text>
                </View>

                <View style={styles.chatBottom}>
                  <View style={styles.messageRow}>
                    {lastMessages[chat.name] && (
                      <Text style={styles.checks}>✓✓</Text>
                    )}

                    <Text style={styles.message}>
                      {lastMessages[chat.name] ?? chat.message}
                    </Text>
                  </View>

                  {chat.unread !== '' &&
                    !readChats.includes(chat.name) && (
                      <Text style={styles.unread}>
                        {chat.unread}
                      </Text>
                    )}
                </View>
              </View>
            </Pressable>

            <Pressable onPress={() => deleteChat(chat)}>
              <Text style={styles.deleteButton}>✕</Text>
            </Pressable>
          </View>
        ))}

        {filteredChats.length === 0 && (
          <Text style={styles.noResults}>No chats found</Text>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <Pressable
          style={styles.floatingButton}
          onPress={() => router.push('/new-chat')}
        >
          <Text style={styles.floatingButtonText}>✎</Text>
        </Pressable>

        <Text style={styles.activeTab}>💬 Chats</Text>

        <Pressable onPress={() => router.push('/calls')}>
          <Text style={styles.tab}>📞 Calls</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/settings')}>
          <Text style={styles.tab}>⚙ Settings</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  menu: { fontSize: 25, color: '#229ED9' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#229ED9' },
  deleted: { color: '#229ED9', fontSize: 14 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F5',
    margin: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
  },
  searchIcon: { fontSize: 23, color: '#777' },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16 },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  chatMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#DCEFFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 27 },
  chatInfo: {
    flex: 1,
    marginLeft: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
    paddingBottom: 12,
  },
  chatTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chatName: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  time: { fontSize: 12, color: '#888' },
  chatBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checks: { color: '#229ED9', marginRight: 5 },
  message: { fontSize: 14, color: '#777' },
  unread: {
    backgroundColor: '#229ED9',
    color: '#FFFFFF',
    overflow: 'hidden',
    borderRadius: 12,
    paddingHorizontal: 7,
    fontSize: 12,
  },
  deleteButton: {
    color: 'red',
    marginLeft: 12,
    padding: 8,
  },
  bottomBar: {
    height: 58,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  activeTab: { color: '#229ED9', fontWeight: 'bold' },
  tab: { color: '#888' },
  noResults: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#888',
  },
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 75,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#229ED9',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  floatingButtonText: {
    color: '#FFFFFF',
    fontSize: 28,
  },
});
