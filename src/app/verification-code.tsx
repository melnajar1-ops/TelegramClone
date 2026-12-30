import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DEMO_CODE = '12345';

export default function VerificationCodeScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const verifyCode = () => {
    if (code === DEMO_CODE) {
      setError('');
      router.replace('/chats');
    } else {
      setError('Incorrect code. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>✉</Text>
        </View>

        <Text style={styles.title}>Verification Code</Text>

        <Text style={styles.description}>
          We sent a verification code to:
        </Text>

        <Text style={styles.phone}>{phone}</Text>

        <Text style={styles.label}>Enter your code</Text>

        <TextInput
          style={styles.input}
          placeholder="12345"
          keyboardType="number-pad"
          maxLength={5}
          value={code}
          onChangeText={(value) => {
            setCode(value);
            setError('');
          }}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable
          style={styles.button}
          onPress={verifyCode}
        >
          <Text style={styles.buttonText}>VERIFY</Text>
        </Pressable>

        <Pressable onPress={() => router.back()}>
          <Text style={styles.edit}>Edit phone number</Text>
        </Pressable>
      </View>

      <Text style={styles.hint}>
        Demo verification code: {DEMO_CODE}
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 25,
  },
  back: {
    color: '#229ED9',
    fontSize: 18,
    marginTop: 10,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  iconCircle: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#E5F5FC',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  icon: {
    fontSize: 38,
    color: '#229ED9',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222222',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
  },
  phone: {
    fontSize: 17,
    color: '#229ED9',
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
  label: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#229ED9',
    borderRadius: 10,
    padding: 15,
    fontSize: 22,
    textAlign: 'center',
    letterSpacing: 8,
  },
  error: {
    color: '#E53935',
    textAlign: 'center',
    marginTop: 12,
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  edit: {
    color: '#229ED9',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 15,
  },
  hint: {
    color: '#888888',
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 10,
  },
});