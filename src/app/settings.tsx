import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const settingsItems = [
  { icon: '👤', title: 'Edit Profile', subtitle: 'Name, username, bio' },
  { icon: '🔔', title: 'Notifications and Sounds', subtitle: 'Message notifications' },
  { icon: '🔒', title: 'Privacy and Security', subtitle: 'Blocked users, last seen' },
  { icon: '💬', title: 'Chat Settings', subtitle: 'Theme, wallpaper, text size' },
  { icon: '📁', title: 'Data and Storage', subtitle: 'Storage usage, auto-download' },
  { icon: '🌐', title: 'Language', subtitle: 'English' },
  { icon: '❓', title: 'Help', subtitle: 'FAQ, ask a question' },
];

export default function SettingsScreen() {
  const [profileName, setProfileName] = useState('Mohammed');

  useEffect(() => {
    AsyncStorage.getItem('user_profile').then((saved) => {
      if (saved) {
        const profile = JSON.parse(saved);
        setProfileName(profile.name || 'Mohammed');
      }
    });
  }, []);

  return (    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 38 }}>👤</Text>
          </View>
<Text style={styles.name}>{profileName}</Text>
<Text style={styles.phone}>+000 000 0000</Text>        </View>

       {settingsItems.map((item) => (
  <Pressable
    key={item.title}
    style={styles.item}
onPress={() => router.push({
  pathname: item.title === 'Edit Profile'
    ? '/edit-profile'
    : '/setting-details',
  params: { title: item.title },
} as any)}  >
            <Text style={styles.icon}>{item.icon}</Text>
            <View style={styles.info}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        <Text style={styles.version}>Telegram Clone · Version 1.0</Text>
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
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#222' },
  profile: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 25,
    marginBottom: 12,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#DCEFFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { fontSize: 19, fontWeight: 'bold', marginTop: 12 },
  phone: { color: '#888', marginTop: 5 },
  item: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 1,
  },
  icon: { fontSize: 23, width: 42 },
  info: { flex: 1 },
  itemTitle: { fontSize: 16, color: '#222' },
  subtitle: { fontSize: 13, color: '#888', marginTop: 4 },
  arrow: { fontSize: 25, color: '#AAA' },
  version: {
    textAlign: 'center',
    color: '#999',
    margin: 25,
  },
});
