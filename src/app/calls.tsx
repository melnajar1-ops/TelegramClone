
import { router } from 'expo-router';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const calls = [
  { name: 'Ahmed', avatar: '👨', time: 'Today, 12:30 PM', type: '↗ Incoming' },
  { name: 'Sara', avatar: '👩', time: 'Today, 10:15 AM', type: '↗ Incoming' },
  { name: 'Mohammed', avatar: '🙂', time: 'Yesterday, 8:20 PM', type: '↙ Outgoing' },
  { name: 'Family Group', avatar: '👨‍👩‍👧‍👦', time: 'Yesterday, 5:00 PM', type: '↗ Incoming' },
];

export default function CallsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹</Text>
        </Pressable>
        <Text style={styles.title}>Calls</Text>
      </View>

      <ScrollView>
        {calls.map((call) => (
          <View key={call.name} style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{call.avatar}</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.name}>{call.name}</Text>
              <Text style={styles.time}>{call.time}</Text>
              <Text style={styles.type}>{call.type}</Text>
            </View>
<Pressable
  onPress={() =>
    Alert.alert(
      'Demo Call',
      `Calling ${call.name} is not available in this prototype.`
    )
  }
>
  <Text style={styles.phone}>📞</Text>
</Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  back: { fontSize: 32, color: '#229ED9', marginRight: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#229ED9' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#DCEFFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 25 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  time: { fontSize: 13, color: '#888', marginTop: 4 },
  type: { fontSize: 12, color: '#229ED9', marginTop: 3 },
  phone: { fontSize: 23, color: '#229ED9' },
});
