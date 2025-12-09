import { Stack } from 'expo-router';
import { PaperProvider, MD3DarkTheme } from 'react-native-paper';

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#FFFFFF',
    background: '#000000',
    surface: '#000000',
    text: '#FFFFFF',
    onSurface: '#FFFFFF',      // Input text color
    onSurfaceVariant: '#999',
  },
  roundness: 1,
};

export default function Layout() {
  return (
    <PaperProvider theme={theme}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.background },
          headerTintColor: theme.colors.text,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Home' }} />
        <Stack.Screen name="auth/login" options={{ title: 'Login' }} />
        <Stack.Screen name="auth/signup" options={{ title: 'Sign Up' }} />
        <Stack.Screen name="user/profile" options={{ title: 'Profile' }} />
      </Stack>
    </PaperProvider>
  );
}