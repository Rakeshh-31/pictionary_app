import { View, Text } from 'react-native';

export default function CanvasBoard() {
  return (
    <View
      style={{
        height: 200,
        backgroundColor: '#eee',
        margin: 10,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text>🎨 Drawing Area</Text>
    </View>
  );
}