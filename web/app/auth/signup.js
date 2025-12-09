import { View, StyleSheet } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import SignupForm from '../../components/SignupForm';
import CenteredContainer from '../../components/CenteredContainer';
import { formStyles } from '../../constants/styles';


export default function Signup() {
  const handleSignupSuccess = (data) => {
    console.log('User created:', data);
    router.replace("/user/profile")
  };

  return (
    <CenteredContainer>
      <SignupForm onLoginSuccess={handleSignupSuccess} styles={formStyles}/>
    </CenteredContainer>
  );
}