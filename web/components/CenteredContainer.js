// components/CenteredContainer.js
import { View } from 'react-native';

export default function CenteredContainer({ children, style }) {
  return (
    <View style={[
      { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: 20 
      },
      style
    ]}>
      {children}
    </View>
  );
}