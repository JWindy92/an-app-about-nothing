import { View, StyleSheet } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginForm from '../../components/LoginForm';
import CenteredContainer from '../../components/CenteredContainer';
import { formStyles } from '../../constants/styles';
import { useRouter } from 'expo-router';


export default function Login() {
  const router = useRouter();
  const handleLoginSuccess = async (data) => {
    console.log('User logged in:', data);
    await AsyncStorage.setItem('user', JSON.stringify(data.user));
    router.replace("/user/profile");
  };

  return (
    <CenteredContainer>
      <LoginForm onLoginSuccess={handleLoginSuccess} styles={formStyles}/>
    </CenteredContainer>
  );
}