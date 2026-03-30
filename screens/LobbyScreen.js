import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useState } from 'react';
import { generateRandomRoomId } from '../utils/helpers';
import { logger } from '../utils/logger';
import Toast from 'react-native-toast-message';

export default function LobbyScreen({ startGame, goBack }) {
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');

  const handleGenerateRandomRoom = () => {
    logger.info("Generating random room ID from Helper Utils");
    setRoomId(generateRandomRoomId());
  };

  const handleJoin = () => {
    if (!name.trim()) {
      logger.warn("User attempted join without name");
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter your name first!'
      });
      return;
    }
    logger.info(`Joining room ${roomId || 'default'} as ${name}`);
    startGame();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.card}>
          <TouchableOpacity onPress={goBack} style={styles.backBtn} activeOpacity={0.7}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Join a Room 🚪</Text>
          <Text style={styles.subtitle}>Enter your name & a room code</Text>

          <Text style={styles.label}>ENTER NAME</Text>
          <TextInput
            style={styles.input}
            placeholder="enter name"
            placeholderTextColor="#AAA"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>ROOM ID</Text>
          <View style={styles.roomRow}>
            <TextInput
              style={[styles.input, styles.roomInput]}
              placeholder=""
              placeholderTextColor="#AAA"
              value={roomId}
              onChangeText={setRoomId}
            />
            <TouchableOpacity style={styles.randomBtn} onPress={handleGenerateRandomRoom} activeOpacity={0.8}>
              <Text style={styles.randomBtnText}>🎲 Random</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.joinBtn} onPress={handleJoin} activeOpacity={0.8}>
            <Text style={styles.joinBtnText}>Join / Create Room 🎉</Text>
          </TouchableOpacity>

          <View style={styles.footerNotes}>
            <Text style={styles.footerText}>Share the same Room ID with friends!</Text>
            <Text style={styles.footerText}>Open multiple tabs to test locally 💻</Text>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 30,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 10,
  },
  backBtn: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  backText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FF6B6B',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginBottom: 30,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888',
    marginBottom: 10,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#FFF9F0',
    borderWidth: 1.5,
    borderColor: '#F2E8DF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
    marginBottom: 25,
  },
  roomRow: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  roomInput: {
    flex: 1,
    marginBottom: 0,
  },
  randomBtn: {
    backgroundColor: '#FFD93D',
    marginLeft: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    shadowColor: '#DAA520',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    borderBottomWidth: 4,
    borderBottomColor: '#E5C335',
  },
  randomBtnText: {
    fontWeight: 'bold',
    color: '#444',
  },
  joinBtn: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 18,
    borderRadius: 16,
    borderBottomWidth: 5,
    borderBottomColor: '#E55A5A',
    alignItems: 'center',
    marginBottom: 24,
  },
  joinBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerNotes: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 6,
  },
});