
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function BlockedUsersScreen() {
  const [users, setUsers] = useState<string[]>([]);
  const [newUser, setNewUser] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      const saved = await AsyncStorage.getItem('blocked_users');
      if (saved) {
        setUsers(JSON.parse(saved));
      }
    };

    loadUsers();
  }, []);

  const saveUsers = async (updated: string[]) => {
    setUsers(updated);
    await AsyncStorage.setItem('blocked_users', JSON.stringify(updated));
  };

  const addUser = async () => {
    const name = newUser.trim();

    if (!name || users.includes(name)) return;

    await saveUsers([...users, name]);
    setNewUser('');
  };

  const unblockUser = async (name: string) => {
    await saveUsers(users.filter((user) => user !== name));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Blocked Users</Text>
      </View>

      <View style={styles.addContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          value={newUser}
          onChangeText={setNewUser}
        />
        <Pressable style={styles.addButton} onPress={addUser}>
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>

      <ScrollView>
        {users.map((user) => (
          <View key={user} style={styles.userRow}>
            <Text style={styles.userName}>{user}</Text>
            <Pressable onPress={() => unblockUser(user)}>
              <Text style={styles.unblock}>Unblock</Text>
            </Pressable>
          </View>
        ))}

        {users.length === 0 && (
          <Text style={styles.empty}>No blocked users</Text>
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
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  addContainer: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: '#229ED9',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 8,
  },
  addText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  userRow: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 1,
  },
  userName: {
    fontSize: 16,
    color: '#222',
  },
  unblock: {
    color: '#229ED9',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#888',
  },
});
