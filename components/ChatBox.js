import { View, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function ChatBox() {
  const [msg, setMsg] = useState('');

  return (
    <View style={{ flexDirection: 'row', padding: 10 }}>
      <TextInput
        value={msg}
        onChangeText={setMsg}
        placeholder="Guess..."
        style={{
          flex: 1,
          borderWidth: 1,
          padding: 8,
          borderRadius: 8,
        }}
      />
      <Button title="Send" onPress={() => setMsg('')} />
    </View>
  );
}