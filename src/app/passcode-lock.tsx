
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function PasscodeLockScreen() {
  const [passcode, setPasscode] = useState('');
  const [savedPasscode, setSavedPasscode] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('app_passcode').then((value) => {
      if (value) setSavedPasscode(value);
    });
  }, []);

const savePasscode = async () => {
  if (!/^\d{4}$/.test(passcode)) {
    Alert.alert('Invalid Passcode', 'Enter exactly 4 digits.');
    return;
  }

  await AsyncStorage.setItem('app_passcode', passcode);
  setSavedPasscode(passcode);
  setPasscode('');

  Alert.alert('Success', 'Passcode saved successfully.');
};

  const disablePasscode = async () => {
    await AsyncStorage.removeItem('app_passcode');
    setSavedPasscode('');
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <Text style={styles.title}>Passcode Lock</Text>

      <Text style={styles.status}>
        {savedPasscode ? 'Passcode is enabled' : 'Passcode is disabled'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter 4-digit passcode"
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={passcode}
        onChangeText={setPasscode}
      />

      <Pressable style={styles.button} onPress={savePasscode}>
        <Text style={styles.buttonText}>Save Passcode</Text>
      </Pressable>

      <Pressable style={styles.disableButton} onPress={disablePasscode}>
        <Text style={styles.disableText}>Disable Passcode</Text>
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
  back: {
    color: '#229ED9',
    fontSize: 17,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 20,
    color: '#222',
  },
  status: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 18,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  disableButton: {
    padding: 15,
    alignItems: 'center',
  },
  disableText: {
    color: '#E53935',
  },
});
