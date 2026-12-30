
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput
} from 'react-native';

export default function TwoStepVerificationScreen() {
  const [password, setPassword] = useState('');
  const [hint, setHint] = useState('');
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const saved = await AsyncStorage.getItem('two_step_verification');

      if (saved) {
        const data = JSON.parse(saved);
        setPassword(data.password || '');
        setHint(data.hint || '');
        setRecoveryEmail(data.recoveryEmail || '');
        setEnabled(data.enabled || false);
      }
    };

    loadData();
  }, []);

  const saveSettings = async () => {
  if (password.trim().length < 4) {
    Alert.alert('Error', 'Password must contain at least 4 characters.');
    return;
  }

  if (
    recoveryEmail.trim() !== '' &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recoveryEmail.trim())
  ) {
    Alert.alert('Error', 'Enter a valid recovery email.');
    return;
  }

  const data = {
    password: password.trim(),
    hint: hint.trim(),
    recoveryEmail: recoveryEmail.trim(),
    enabled: true,
  };

  await AsyncStorage.setItem(
    'two_step_verification',
    JSON.stringify(data)
  );

  setEnabled(true);
  Alert.alert('Success', 'Two-Step Verification has been enabled.');
};

  const disableSettings = async () => {
    await AsyncStorage.removeItem('two_step_verification');
    setPassword('');
    setHint('');
    setRecoveryEmail('');
    setEnabled(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <Text style={styles.title}>Two-Step Verification</Text>

      <Text style={styles.description}>
        Create an additional password to protect your account.
      </Text>

      <Text style={styles.status}>
        Status: {enabled ? 'Enabled' : 'Disabled'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Password hint"
        value={hint}
        onChangeText={setHint}
      />

      <TextInput
        style={styles.input}
        placeholder="Recovery email (optional)"
        keyboardType="email-address"
        autoCapitalize="none"
        value={recoveryEmail}
        onChangeText={setRecoveryEmail}
      />

      <Pressable style={styles.button} onPress={saveSettings}>
        <Text style={styles.buttonText}>Save Password</Text>
      </Pressable>

      <Pressable style={styles.disableButton} onPress={disableSettings}>
        <Text style={styles.disableText}>Disable Two-Step Verification</Text>
      </Pressable>
    </ScrollView>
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
    color: '#222',
    marginTop: 30,
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: '#666',
    marginBottom: 20,
  },
  status: {
    fontSize: 16,
    color: '#229ED9',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 12,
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
