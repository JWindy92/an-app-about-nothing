import { View, Text, StyleSheet } from 'react-native';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function Login() {
  const handleLogin = () => {
    // Add login logic here
    console.log('Login pressed');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      
      <Input placeholder="Email" />
      <Input placeholder="Password" secureTextEntry />
      
      <Button title="Login" onPress={handleLogin} />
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
