import { View, Text, Pressable, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function SplashScreen({ goToLobby }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.container}>

      {/* Logo */}
      <View style={styles.logoBox}>
        <Text style={{ fontSize: 40 }}>🎨</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>
        <Text style={{ color: '#FF6B6B' }}>P</Text>
        <Text style={{ color: '#4D96FF' }}>i</Text>
        <Text style={{ color: '#6BCB77' }}>c</Text>
        <Text style={{ color: '#FF9F1C' }}>t</Text>
        <Text style={{ color: '#C77DFF' }}>i</Text>
        <Text style={{ color: '#FF6FB5' }}>o</Text>
        <Text style={{ color: '#FFD93D' }}>n</Text>
        <Text style={{ color: '#00C2A8' }}>a</Text>
        <Text style={{ color: '#FF8FAB' }}>r</Text>
        <Text style={{ color: '#4D96FF' }}>y</Text>
      </Text>

      <Text style={styles.subtitle}>
        Draw · Guess · Win Together 🎉
      </Text>

      {/* Start Button */}
      <Pressable style={styles.startBtn} onPress={goToLobby}>
        <Text style={styles.startText}>🚀 Start Playing!</Text>
      </Pressable>

      {/* How Button */}
      <Pressable style={styles.howBtn} onPress={() => setShowModal(true)}>
        <Text style={styles.howText}>📖 How to Play</Text>
      </Pressable>

      {/* How to Play Modal */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>📖 How to Play</Text>
            
            <View style={styles.stepRow}>
              <View style={[styles.stepCircle, { backgroundColor: '#FF6B6B' }]}><Text style={styles.stepNum}>1</Text></View>
              <Text style={styles.stepText}>Create or join a <Text style={{fontWeight: 'bold'}}>Room</Text> by sharing the same Room ID with friends.</Text>
            </View>

            <View style={styles.stepRow}>
              <View style={[styles.stepCircle, { backgroundColor: '#4D96FF' }]}><Text style={styles.stepNum}>2</Text></View>
              <Text style={styles.stepText}>One player becomes the <Text style={{fontWeight: 'bold'}}>Drawer</Text> — they see a secret word and draw it on the canvas!</Text>
            </View>

            <View style={styles.stepRow}>
              <View style={[styles.stepCircle, { backgroundColor: '#6BCB77' }]}><Text style={styles.stepNum}>3</Text></View>
              <Text style={styles.stepText}>All other players are <Text style={{fontWeight: 'bold'}}>Guessers</Text> — type in the chat to guess the word!</Text>
            </View>

            <View style={styles.stepRow}>
              <View style={[styles.stepCircle, { backgroundColor: '#FF9F1C' }]}><Text style={styles.stepNum}>4</Text></View>
              <Text style={styles.stepText}><Text style={{fontWeight: 'bold'}}>Faster guesses = more points!</Text> The guesser and drawer both earn points 🎯</Text>
            </View>

            <View style={styles.stepRow}>
              <View style={[styles.stepCircle, { backgroundColor: '#C77DFF' }]}><Text style={styles.stepNum}>5</Text></View>
              <Text style={styles.stepText}>Everyone takes turns drawing across multiple <Text style={{fontWeight: 'bold'}}>rounds</Text>. Most points wins! 🏆</Text>
            </View>

            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowModal(false)} activeOpacity={0.8}>
              <Text style={styles.modalBtnText}>Got it! Let's Play 🎨</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent', // Allow global blobbing to show through
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoBox: {
    width: 110,
    height: 110,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 8,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#6B6560',
  },
  startBtn: {
    marginTop: 35,
    backgroundColor: '#FF6B6B',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 20,
    elevation: 8,
  },
  startText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  howBtn: {
    marginTop: 15,
    borderWidth: 2,
    borderColor: '#4D96FF',
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  howText: {
    color: '#4D96FF',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '95%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF6B6B',
    textAlign: 'center',
    marginBottom: 20,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNum: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
  modalBtn: {
    marginTop: 15,
    backgroundColor: '#6BCB77',
    paddingVertical: 14,
    borderRadius: 12,
    borderBottomWidth: 4,
    borderBottomColor: '#52A75D',
    alignItems: 'center',
  },
  modalBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});