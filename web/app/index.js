import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>An App About Nothing</Text>
      
      <Link href="/auth/login" style={styles.link}>
        <Text>Go to Login</Text>
      </Link>
      
      <Link href="/auth/signup" style={styles.link}>
        <Text>Go to Sign Up</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  link: {
    marginVertical: 10,
    fontSize: 16,
    color: '#007AFF',
  },
});
