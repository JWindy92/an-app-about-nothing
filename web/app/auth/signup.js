import { View, StyleSheet } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import SignupForm from '../../components/SignupForm';
import CenteredContainer from '../../components/CenteredContainer';
import { formStyles } from '../../constants/styles';


export default function Signup() {
  const handleSignupSuccess = (data) => {
    console.log('User created:', data);
    // Navigate to login or dashboard
  };

  return (
    <CenteredContainer>
      <SignupForm onLoginSuccess={handleSignupSuccess} styles={formStyles}/>
    </CenteredContainer>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 30,
//     textAlign: 'center',
//   },
// });