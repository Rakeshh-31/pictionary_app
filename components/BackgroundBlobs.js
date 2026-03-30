import { View, Text, StyleSheet, Animated } from 'react-native';
import { useEffect, useRef } from 'react';

export default function BackgroundBlobs() {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -15,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 15,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [float]);

  const floatingStyle = {
    transform: [{ translateY: float }],
  };

  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      <Animated.View style={[styles.blobContainer, { top: -50, left: -50, width: 200, height: 200 }, floatingStyle]}>
        <View style={[styles.circle, { width: 200, height: 200, backgroundColor: '#FF6B6B' }]} />
        <Text style={styles.emoji}>🎨</Text>
      </Animated.View>

      <Animated.View style={[styles.blobContainer, { bottom: -40, right: -40, width: 150, height: 150 }, floatingStyle]}>
        <View style={[styles.circle, { width: 150, height: 150, backgroundColor: '#4D96FF' }]} />
        <Text style={styles.emoji}>✏️</Text>
      </Animated.View>

      <Animated.View style={[styles.blobContainer, { bottom: 100, left: -30, width: 120, height: 120 }, floatingStyle]}>
        <View style={[styles.circle, { width: 120, height: 120, backgroundColor: '#6BCB77' }]} />
        <Text style={styles.emoji}>🎲</Text>
      </Animated.View>

      <Animated.View style={[styles.blobContainer, { top: 120, right: -20, width: 100, height: 100 }, floatingStyle]}>
        <View style={[styles.circle, { width: 100, height: 100, backgroundColor: '#FFD93D' }]} />
        <Text style={styles.emoji}>🌈</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  blobContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.2,
  },
  emoji: {
    fontSize: 40,
    opacity: 0.8,
  },
});
