import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { globalStyles } from '../constants/styles';
import CenteredContainer from '../components/CenteredContainer';


export default function Home() {
  const router = useRouter();

  return (
    <CenteredContainer>
      {/* <View> */}
        <Text 
        variant="headlineSmall"
        style={globalStyles.title}>
          Do You Belong Here?
        </Text>
        
        <Button 
          mode="text" 
          onPress={() => router.push('/auth/login')}
          style={globalStyles.button}
          labelStyle={{ textDecorationLine: 'underline' }}
          compact
        >
          Yes
        </Button>
        
        <Button 
          mode="outlined"
          onPress={() => router.push('/auth/signup')}
          style={[globalStyles.button, {marginTop: '100px'}]}
          // labelStyle={{ textDecorationLine: 'underline' }}
          // compact
        >
          Join Us
        </Button>

        {/* <Button 
          mode="outlined" 
          onPress={() => router.push('/user/profile')}
        >
          Go to Profile Page
        </Button> */}
      {/* </View> */}
    </CenteredContainer>
  );
}