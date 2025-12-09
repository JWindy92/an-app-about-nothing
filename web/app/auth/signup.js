import { View, Text, StyleSheet } from 'react-native';
import SignupForm from '../../components/SignupForm';

export default function Signup() {
  const handleSignupSuccess = (data) => {
    console.log('User created:', data);
    // Navigate to login or dashboard
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <SignupForm onSignupSuccess={handleSignupSuccess} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
});