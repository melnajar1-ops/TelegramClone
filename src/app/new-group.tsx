
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const contacts = ['Ahmed', 'Mohammed', 'Sara'];

export default function NewGroupScreen() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleMember = (name: string) => {
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>New Group</Text>
        <Pressable
          disabled={selected.length === 0}
          onPress={() =>
            router.push({
              pathname: '/new-group-details',
              params: { members: JSON.stringify(selected) },
            })
          }
        >
          <Text style={styles.next}>Next</Text>
        </Pressable>
      </View>

      <Text style={styles.heading}>Add Members</Text>
      <Text style={styles.subtitle}>
        Select contacts to add to your group.
      </Text>

      <ScrollView>
        {contacts.map((name) => {
          const active = selected.includes(name);

          return (
            <Pressable
              key={name}
              style={styles.contact}
              onPress={() => toggleMember(name)}
            >
              <Text style={styles.avatar}>👤</Text>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.check}>
                {active ? '☑' : '○'}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.count}>
        Selected: {selected.length}
      </Text>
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
  next: { color: '#229ED9', fontSize: 16, fontWeight: 'bold' },
  heading: { fontSize: 21, fontWeight: 'bold', margin: 18, color: '#222' },
  subtitle: { color: '#777', marginHorizontal: 18, marginBottom: 15 },
  contact: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 1,
  },
  avatar: { fontSize: 28, marginRight: 14 },
  name: { flex: 1, fontSize: 16, color: '#222' },
  check: { color: '#229ED9', fontSize: 22 },
  count: { padding: 15, color: '#229ED9' },
});
