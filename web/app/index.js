import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
    {/* <View> */}
      <Text variant="headlineLarge" style={styles.title}>
      {/* <Text variant="headlineLarge"> */}
        An App About Nothing
      </Text>
      
      <Button 
        mode="contained" 
        onPress={() => router.push('/auth/login')}
      >
        Go to Login
      </Button>
      
      <Button 
        mode="outlined" 
        onPress={() => router.push('/auth/signup')}
      >
        Go to Sign Up
      </Button>

      <Button 
        mode="outlined" 
        onPress={() => router.push('/user/profile')}
      >
        Go to Profile Page
      </Button>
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
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    marginVertical: 8,
    minWidth: 200,
  },
});