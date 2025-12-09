// import { useState } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-paper';

export default function MemberStats({ user, styles }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <View style={styles?.container}>
      <Text variant="headlineLarge" style={styles?.title}>
        User Profile
      </Text>
      <Text>
        {user?.email}
      </Text>
      <Text>
        Member since: {user?.created_at}
      </Text>
    </View>
  );
}