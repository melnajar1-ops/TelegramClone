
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

type Group = {
  id: string;
  name: string;
  members: string[];
};

export default function GroupInfoScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const groupName = String(name || 'Family Group');

const [members, setMembers] = useState<string[]>([]);

  useEffect(() => {
    const loadGroup = async () => {
      try {
        const savedGroups = await AsyncStorage.getItem('groups');
        const groups: Group[] = savedGroups
          ? JSON.parse(savedGroups)
          : [];

        const currentGroup = groups.find(
          (group) => group.name === groupName
        );

        if (currentGroup && Array.isArray(currentGroup.members)) {
          setMembers(currentGroup.members);
        }
      } catch (error) {
        console.log('Error loading group:', error);
      }
    };

    loadGroup();
  }, [groupName]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Group Info</Text>
      </View>

      <ScrollView>
        <View style={styles.profile}>
          <Text style={styles.avatar}>👥</Text>
          <Text style={styles.name}>{groupName}</Text>
          <Text style={styles.subtitle}>
            {members.length} members
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Members</Text>

          {members.map((member, index) => (
            <View key={`${member}-${index}`} style={styles.member}>
              <Text style={styles.memberAvatar}>👤</Text>
              <Text style={styles.memberName}>{member}</Text>
              {member === 'You' && (
                <Text style={styles.you}>You</Text>
              )}
            </View>
          ))}
        </View>

        <Pressable
          style={styles.action}
          onPress={() =>
            router.push({
              pathname: '/chat-details',
              params: { name: groupName },
            })
          }
        >
          <Text style={styles.actionText}>Open Group Chat</Text>
        </Pressable>

        <Pressable
          style={styles.action}
          onPress={() =>
            router.push({
              pathname: '/shared-media',
              params: { name: groupName },
            })
          }
        >
          <Text style={styles.actionText}>Shared Media</Text>
        </Pressable>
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
  profile: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    padding: 25,
    marginBottom: 12,
  },
  avatar: {
    fontSize: 65,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 10,
  },
  subtitle: {
    color: '#888',
    marginTop: 5,
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#229ED9',
    marginBottom: 12,
  },
  member: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  memberAvatar: {
    fontSize: 25,
    marginRight: 12,
  },
  memberName: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
  you: {
    color: '#888',
  },
  action: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    marginTop: 12,
  },
  actionText: {
    color: '#229ED9',
    fontSize: 16,
  },
});
