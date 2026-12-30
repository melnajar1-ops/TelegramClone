import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function DeletedChatsScreen() {
    const [deletedChats, setDeletedChats] = useState<any[]>([]);

useEffect(() => {
  const loadDeletedChats = async () => {
    try {
      const saved = await AsyncStorage.getItem('deleted_chats');

      if (saved !== null) {
        setDeletedChats(JSON.parse(saved));
      }
    } catch (error) {
      console.log('Error loading deleted chats:', error);
    }
  };

  loadDeletedChats();
}, []);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🗑️ المحادثات المحذوفة</Text>

      {deletedChats.length === 0 ? (
 <Text style={styles.empty}>
  لا توجد محادثات هنا حاليًا
</Text>
) : (
  deletedChats.map((chat, index) => (
    <View
      key={index}
      style={{ padding: 15, borderBottomWidth: 1, borderColor: '#EEEEEE' }}
    >
      <Text style={{ fontSize: 17, fontWeight: 'bold' }}>
        {chat.avatar} {chat.name}
      </Text>

      <Text style={{ color: '#888', marginTop: 5 }}>
        {chat.message}
      </Text>
      <Pressable
 onPress={async () => {
  try {
    const savedChats = await AsyncStorage.getItem('saved_chats');
    const deleted = await AsyncStorage.getItem('deleted_chats');

    const currentChats = savedChats ? JSON.parse(savedChats) : [];
    const currentDeleted = deleted ? JSON.parse(deleted) : [];

    const updatedChats = currentChats.some(
      (item: any) => item.name === chat.name
    )
      ? currentChats
      : [...currentChats, chat];

    const updatedDeleted = currentDeleted.filter(
      (item: any) => item.name !== chat.name
    );

    await AsyncStorage.setItem('saved_chats', JSON.stringify(updatedChats));
    await AsyncStorage.setItem('deleted_chats', JSON.stringify(updatedDeleted));

    setDeletedChats(updatedDeleted);
  } catch (error) {
    console.log('Error restoring chat:', error);
  }
}}
  style={{
    backgroundColor: '#229ED9',
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
    alignSelf: 'flex-start',
  }}
>
  <Text style={{ color: '#FFFFFF' }}>استرجاع المحادثة</Text>
</Pressable>
<Pressable
  onPress={async () => {
    const updatedDeleted = deletedChats.filter(
      (item) => item.name !== chat.name
    );

    await AsyncStorage.setItem(
      'deleted_chats',
      JSON.stringify(updatedDeleted)
    );

    setDeletedChats(updatedDeleted);
  }}
  style={{
    backgroundColor: '#E53935',
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
    alignSelf: 'flex-start',
  }}
>
  <Text style={{ color: '#FFFFFF' }}>حذف نهائي</Text>
</Pressable>
    </View>
  ))
)}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#229ED9',
    marginBottom: 30,
  },
  empty: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
    marginTop: 50,
  },
});