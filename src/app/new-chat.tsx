
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const contacts = [
  { name: 'Ahmed', avatar: '👨' },
  { name: 'Sara', avatar: '👩' },
  { name: 'Mohammed', avatar: '🙂' },
  { name: 'Omar', avatar: '👨' },
  { name: 'Family Group', avatar: '👨‍👩‍👧‍👦' },
];

export default function NewChatScreen() {
  const [search, setSearch] = useState('');

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>New Message</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search"
        value={search}
        onChangeText={setSearch}
      />

      <Pressable
        style={styles.newGroup}
        onPress={() => router.push('/new-group')}
      >
        <Text style={styles.groupAvatar}>👥</Text>
        <Text style={styles.groupText}>New Group</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>CONTACTS</Text>

      <ScrollView>
        {filteredContacts.map((contact) => (
          <Pressable
            key={contact.name}
            style={styles.contact}
            onPress={() =>
              router.push({
                pathname: '/chat-details',
                params: { name: contact.name },
              })
            }
          >
            <Text style={styles.avatar}>{contact.avatar}</Text>

            <Text style={styles.contactName}>
              {contact.name}
            </Text>
          </Pressable>
        ))}

        {filteredContacts.length === 0 && (
          <Text style={styles.empty}>No contacts found</Text>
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
  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  search: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    padding: 13,
    borderRadius: 10,
    fontSize: 15,
  },
  newGroup: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
  },
  groupAvatar: {
    fontSize: 28,
    marginRight: 15,
  },
  groupText: {
    fontSize: 16,
    color: '#229ED9',
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#888',
    fontSize: 13,
    padding: 14,
  },
  contact: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 1,
  },
  avatar: {
    fontSize: 30,
    marginRight: 15,
  },
  contactName: {
    fontSize: 16,
    color: '#222',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30,
  },
});
