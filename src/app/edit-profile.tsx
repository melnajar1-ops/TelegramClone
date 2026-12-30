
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

export default function EditProfileScreen() {
  const [name, setName] = useState('Mohammed');
  const [username, setUsername] = useState('mohammed');
  const [bio, setBio] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      const saved = await AsyncStorage.getItem('user_profile');

      if (saved) {
        const profile = JSON.parse(saved);
        setName(profile.name || 'Mohammed');
        setUsername(profile.username || 'mohammed');
        setBio(profile.bio || '');
      }
    };

    loadProfile();
  }, []);

  const saveProfile = async () => {
    await AsyncStorage.setItem(
      'user_profile',
      JSON.stringify({ name, username, bio })
    );

    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Edit Profile</Text>
        <Pressable onPress={saveProfile}>
          <Text style={styles.save}>Save</Text>
        </Pressable>
      </View>

      <ScrollView>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 55 }}>👤</Text>
        </View>

        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
        />

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          placeholder="Username"
        />

        <Text style={styles.label}>Bio</Text>
        <TextInput
          style={[styles.input, styles.bio]}
          value={bio}
          onChangeText={setBio}
          placeholder="Write something about yourself"
          multiline
        />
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
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  back: { fontSize: 32, color: '#229ED9' },
  title: { fontSize: 19, fontWeight: 'bold', color: '#222' },
  save: { fontSize: 16, color: '#229ED9', fontWeight: 'bold' },
  avatar: {
    alignItems: 'center',
    padding: 25,
    backgroundColor: '#FFFFFF',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginHorizontal: 16,
    marginTop: 15,
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginHorizontal: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  bio: { minHeight: 100, textAlignVertical: 'top' },
});
