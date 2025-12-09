import { View, StyleSheet } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import LoginForm from '../../components/LoginForm';
import CenteredContainer from '../../components/CenteredContainer';
import { formStyles } from '../../constants/styles';


export default function Login() {
  const handleLoginSuccess = (data) => {
    console.log('User logged in:', data);
    // Navigate to dashboard or store token
  };

  return (
    <CenteredContainer>
      <LoginForm onLoginSuccess={handleLoginSuccess} styles={formStyles}/>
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