import { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';

export default function SignupForm({ onSignupSuccess, styles }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:8080/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Account created!');
        onSignupSuccess?.(result);
      } else {
        Alert.alert('Signup Failed', result.error || 'Could not create account');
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
        Register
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
      <TextInput
        label="Confirm Password"
        value={confirmPassword}
        secureTextEntry={true}
        onChangeText={setConfirmPassword}
        mode="outlined"
        editable={!isSubmitting}
      />
      <Button 
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
      {isSubmitting ? "Creating account..." : "Sign Up"}
      </Button>
    </View>
  );
}