import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PhoneNumberScreen() {
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Palestine');
  const [code, setCode] = useState('+970');

  const changeCountry = () => {
    if (country === 'Palestine') {
      setCountry('United States');
      setCode('+1');
    } else {
      setCountry('Palestine');
      setCode('+970');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.title}>Your Phone Number</Text>

        <Text style={styles.description}>
          Please confirm your country code and enter your phone number.
        </Text>

        <Pressable style={styles.countryBox} onPress={changeCountry}>
          <View>
            <Text style={styles.label}>Country</Text>
            <Text style={styles.value}>{country} ▼</Text>
          </View>
          <Text style={styles.code}>{code}</Text>
        </Pressable>

        <View style={styles.phoneBox}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <Pressable
  style={styles.button}
  onPress={() => {
    if (phone.trim().length < 6) {
      Alert.alert('Invalid Number', 'Please enter a valid phone number.');
      return;
    }

    router.push({
      pathname: '/verification-code',
      params: { phone: `${code} ${phone}` },
    });
  }}
>
  <Text style={styles.buttonText}>CONTINUE</Text>
</Pressable>
      </View>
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
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 12,
  },
  description: {
    color: '#777777',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 35,
  },
  countryBox: {
    borderWidth: 1,
    borderColor: '#229ED9',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    color: '#888888',
    fontSize: 13,
    marginBottom: 7,
  },
  value: {
    color: '#222222',
    fontSize: 16,
  },
  code: {
    color: '#229ED9',
    fontSize: 18,
    fontWeight: 'bold',
  },
  phoneBox: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 12,
    marginBottom: 30,
  },
  input: {
    fontSize: 17,
    color: '#222222',
    padding: 5,
  },
  button: {
    backgroundColor: '#229ED9',
    padding: 17,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});