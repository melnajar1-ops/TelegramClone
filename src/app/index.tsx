import { router } from 'expo-router';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
<StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.logoCircle}>
          <Text style={styles.logo}>➤</Text>
        </View>

        <Text style={styles.title}>Telegram</Text>

        <Text style={styles.description}>
          A simple, fast and secure messaging app.
          {'\n'}
          Connect with your friends and family.
        </Text>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push('/phone-number')}
        >
          <Text style={styles.buttonText}>START MESSAGING</Text>
        </Pressable>

        <Text style={styles.footerText}>
          Welcome to Telegram
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 35,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoCircle: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: '#229ED9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 65,
    transform: [{ rotate: '-30deg' }],
    marginLeft: -7,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 25,
  },

  footer: {
    alignItems: 'center',
    gap: 18,
  },

  button: {
    width: '100%',
    backgroundColor: '#229ED9',
    paddingVertical: 17,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonPressed: {
    opacity: 0.75,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },

  footerText: {
    fontSize: 13,
    color: '#999999',
  },
});