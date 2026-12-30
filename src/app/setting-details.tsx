
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import {
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

export default function SettingDetailsScreen() {
  const { title } = useLocalSearchParams();

  const [switches, setSwitches] = useState<Record<string, boolean>>({});
  const [showPrivacyOptions, setShowPrivacyOptions] = useState(false);

  const [privacyChoice, setPrivacyChoice] = useState('Everyone');
  const [profilePhotoChoice, setProfilePhotoChoice] = useState('Everyone');

  const options: Record<string, string[]> = {
    'Notifications and Sounds': [
      'Private Chats Notifications',
      'Group Notifications',
      'Channel Notifications',
      'Sound',
      'Vibration',
    ],
    'Privacy and Security': [
      'Last Seen and Online',
      'Profile Photos',
      'Blocked Users',
      'Passcode Lock',
      'Two-Step Verification',
    ],
    'Chat Settings': [
      'Theme',
      'Wallpaper',
      'Text Size',
      'Message Corners',
    ],
    'Data and Storage': [
      'Storage Usage',
      'Automatic Media Download',
      'Network Usage',
    ],
    'Language': [
      'English',
      'Arabic',
    ],
    'Edit Profile': [
      'Name',
      'Username',
      'Bio',
    ],
    'Help': [
      'FAQ',
      'Ask a Question',
    ],
  };

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem('notification_settings');

        if (saved) {
          setSwitches(JSON.parse(saved));
        }

        const savedPrivacy = await AsyncStorage.getItem('last_seen');

        if (savedPrivacy) {
          setPrivacyChoice(savedPrivacy);
        }

        const savedProfilePhoto = await AsyncStorage.getItem('profile_photo');

        if (savedProfilePhoto) {
          setProfilePhotoChoice(savedProfilePhoto);
        }
      } catch (error) {
        console.log('Error loading settings:', error);
      }
    };

    loadSettings();
  }, []);

  const toggleSwitch = async (item: string, value: boolean) => {
    const updated = { ...switches, [item]: value };

    setSwitches(updated);

    try {
      await AsyncStorage.setItem(
        'notification_settings',
        JSON.stringify(updated)
      );
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const selectPrivacyOption = async (item: string, choice: string) => {
    try {
      if (item === 'Last Seen and Online') {
        setPrivacyChoice(choice);
        await AsyncStorage.setItem('last_seen', choice);
      } else {
        setProfilePhotoChoice(choice);
        await AsyncStorage.setItem('profile_photo', choice);
      }

      setShowPrivacyOptions(false);
    } catch (error) {
      console.log('Error saving privacy setting:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>

        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      <ScrollView>
        {(options[String(title)] || []).map((item) => (
          <View key={item} style={styles.item}>
<Pressable
  onPress={() => {
    if (String(title) === 'Privacy and Security') {
      if (item === 'Blocked Users') {
        router.push('/blocked-users');
      } else if (item === 'Passcode Lock') {
        router.push('/passcode-lock');
      } else if (item === 'Two-Step Verification') {
        router.push('/two-step-verification');
      }
    }
  }}
  disabled={
    !(
      String(title) === 'Privacy and Security' &&
      [
        'Blocked Users',
        'Passcode Lock',
        'Two-Step Verification',
      ].includes(item)
    )
  }
>
  <Text style={styles.itemText}>{item}</Text>
</Pressable>
           {String(title) === 'Privacy and Security' &&
['Blocked Users', 'Passcode Lock', 'Two-Step Verification'].includes(item) ? null :
String(title) === 'Privacy and Security' &&
(item === 'Last Seen and Online' || item === 'Profile Photos') ? (
              <View>
                <Pressable
                  onPress={() =>
                    setShowPrivacyOptions(!showPrivacyOptions)
                  }
                >
                  <Text style={styles.choiceText}>
                    {item === 'Last Seen and Online'
                      ? privacyChoice
                      : profilePhotoChoice} ▼
                  </Text>
                </Pressable>

                {showPrivacyOptions && (
                  <View style={styles.privacyOptions}>
                    {['Everyone', 'My Contacts', 'Nobody'].map((choice) => (
                      <Pressable
                        key={choice}
                        onPress={() => selectPrivacyOption(item, choice)}
                      >
                        <Text style={styles.optionText}>{choice}</Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>
                        ) :
            String(title) === 'Notifications and Sounds' ||
            (String(title) === 'Data and Storage' &&
              item === 'Automatic Media Download') ? (
              <Switch
                value={switches[item] ?? false}
                onValueChange={(value) => toggleSwitch(item, value)}
              />
            ) : null}
          </View>
        ))}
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
  item: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemText: {
    fontSize: 16,
    color: '#222',
  },
  choiceText: {
    color: '#3390EC',
    fontSize: 14,
  },
  privacyOptions: {
    backgroundColor: '#FFFFFF',
    padding: 4,
  },
  optionText: {
    padding: 8,
    color: '#3390EC',
  },
});
