import { View, Text, TouchableOpacity } from 'react-native';
import CanvasBoard from '../components/CanvasBoard';
import ChatBox from '../components/ChatBox';
import PlayerList from '../components/PlayerList';

export default function GameScreen({ goBack }) {
  return (
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingTop: 50, flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={goBack} style={{ padding: 10 }}>
          <Text style={{ fontSize: 18, color: '#4D96FF', fontWeight: 'bold' }}>{"< Return to Lobby"}</Text>
        </TouchableOpacity>
      </View>

      <Text style={{ textAlign: 'center', fontSize: 20 }}>
        🎮 Game Screen
      </Text>

      <PlayerList />
      <CanvasBoard />
      <ChatBox />
    </View>
  );
}