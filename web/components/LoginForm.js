import { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import Button from './Button';
import Input from './Input';

export default function LoginForm({ onLoginSuccess, styles}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Welcome back!');
        onLoginSuccess?.(result);
      } else {
        Alert.alert('Login Failed', result.error || 'Invalid credentials');
      }
    } catch (err) {
      Alert.alert('Error', 'Cannot reach server');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles?.form}>
        <Text variant="headlineLarge" style={styles?.title}>
            Login
        </Text>
        <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
        />
        <TextInput
            label="Password"
            value={password}
            secureTextEntry={true}
            onChangeText={setPassword}
            mode="outlined"
            editable={!isSubmitting}
        />

      <Button 
        title={isSubmitting ? "Signing in..." : "Login"} 
        onPress={handleSubmit}
        disabled={isSubmitting}
      />
    </View>
  );
}