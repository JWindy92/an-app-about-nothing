import { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import LoginForm from '../../components/LoginForm';


export default function Login() {
  const handleLoginSuccess = (data) => {
    console.log('User logged in:', data);
    // Navigate to dashboard or store token
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <LoginForm onLoginSuccess={handleLoginSuccess} />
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