
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function NewGroupDetailsScreen() {
  const { members } = useLocalSearchParams<{ members: string }>();
  const [groupName, setGroupName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  let selectedMembers: string[] = [];

  try {
    const parsed = JSON.parse(members || '[]');
    if (Array.isArray(parsed)) {
      selectedMembers = parsed.map(String);
    }
  } catch (error) {
    console.log('Error reading selected members:', error);
  }

  const createGroup = async () => {
    const name = groupName.trim();

    if (!name) {
      Alert.alert('Group Name', 'Please enter a group name.');
      return;
    }

    if (selectedMembers.length === 0) {
      Alert.alert('Members', 'Please select group members.');
      return;
    }

    setIsSaving(true);

    try {
      const saved = await AsyncStorage.getItem('groups');
      const groups = saved ? JSON.parse(saved) : [];
      const alreadyExists = groups.some(
  (group: { name: string }) =>
    group.name.toLowerCase() === name.toLowerCase()
);

if (alreadyExists) {
  Alert.alert('Group Exists', 'This group name already exists.');
  return;
}

      const newGroup = {
        id: Date.now().toString(),
        name,
        members: selectedMembers,
      };

      const updated = [...groups, newGroup];

      await AsyncStorage.setItem('groups', JSON.stringify(updated));

      router.replace('/chats');
    } catch (error) {
      console.log('Error creating group:', error);
      Alert.alert('Error', 'Could not create the group. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Group Details</Text>
      </View>

      <Text style={styles.avatar}>👥</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter group name"
        value={groupName}
        onChangeText={setGroupName}
      />

      <Text style={styles.membersTitle}>Selected Members</Text>

      <Text style={styles.members}>
        {selectedMembers.join(', ')}
      </Text>

      <Pressable
        style={[styles.button, isSaving && { opacity: 0.6 }]}
        onPress={createGroup}
        disabled={isSaving}
      >
        <Text style={styles.buttonText}>
          {isSaving ? 'Creating...' : 'Create Group'}
        </Text>
      </Pressable>
    </View>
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
  },
  membersTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 25,
    color: '#222',
  },
  members: {
    color: '#666',
    marginTop: 10,
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
