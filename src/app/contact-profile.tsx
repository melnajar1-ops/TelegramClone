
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

export default function ContactProfileScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const contactName = String(name || 'Contact');

  const [isBlocked, setIsBlocked] = useState(false);

  useEffect(() => {
    const loadBlockedStatus = async () => {
      try {
        const savedUsers = await AsyncStorage.getItem('blocked_users');
        const blockedUsers: string[] = savedUsers
          ? JSON.parse(savedUsers)
          : [];

        setIsBlocked(blockedUsers.includes(contactName));
      } catch (error) {
        console.log('Error loading blocked users:', error);
      }
    };

    loadBlockedStatus();
  }, [contactName]);

  const toggleBlock = async () => {
    try {
      const savedUsers = await AsyncStorage.getItem('blocked_users');
      const blockedUsers: string[] = savedUsers
        ? JSON.parse(savedUsers)
        : [];

      let updatedUsers: string[];

      if (blockedUsers.includes(contactName)) {
        updatedUsers = blockedUsers.filter(
          (user) => user !== contactName
        );
      } else {
        updatedUsers = [...blockedUsers, contactName];
      }

      await AsyncStorage.setItem(
        'blocked_users',
        JSON.stringify(updatedUsers)
      );

      setIsBlocked(!isBlocked);
    } catch (error) {
      console.log('Error updating blocked users:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Contact Info</Text>
      </View>

      <View style={styles.profile}>
        <Text style={styles.avatar}>👤</Text>
        <Text style={styles.name}>{contactName}</Text>
        <Text style={styles.status}>last seen recently</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Information</Text>
        <Text style={styles.info}>Phone: Not available</Text>
        <Text style={styles.info}>Username: Not available</Text>
        <Text style={styles.info}>
          Bio: Hey there! I'm using Telegram.
        </Text>
      </View>

      <Pressable
        style={styles.action}
        onPress={() =>
          router.push({
            pathname: '/chat-details',
            params: { name: contactName },
          })
        }
      >
        <Text style={styles.actionText}>Send Message</Text>
      </Pressable>

      <Pressable
        style={styles.action}
        onPress={() =>
          router.push({
            pathname: '/shared-media',
            params: { name: contactName },
          })
        }
      >
        <Text style={styles.actionText}>Shared Media</Text>
      </Pressable>

      <Pressable style={styles.action} onPress={toggleBlock}>
        <Text style={styles.blockText}>
          {isBlocked ? 'Unblock User' : 'Block User'}
        </Text>
      </Pressable>
    </ScrollView>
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
  profile: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 30,
    marginBottom: 12,
  },
  avatar: {
    fontSize: 65,
  },
  name: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#222',
  },
  status: {
    color: '#888',
    marginTop: 5,
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#229ED9',
  },
  info: {
    fontSize: 15,
    color: '#333',
    paddingVertical: 7,
  },
  action: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    marginBottom: 1,
  },
  actionText: {
    color: '#229ED9',
    fontSize: 16,
  },
  blockText: {
    color: '#E53935',
    fontSize: 16,
  },
});
