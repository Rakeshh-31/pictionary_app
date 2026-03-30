import { View, Text } from 'react-native';

export default function PlayerList() {
  return (
    <View style={{ padding: 10 }}>
      <Text style={{ fontSize: 18 }}>👤 Players</Text>
      <Text>- You</Text>
    </View>
  );
}