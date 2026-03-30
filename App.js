import { useState, useEffect } from 'react';
import { BackHandler, View, StyleSheet } from 'react-native';
import SplashScreen from './screens/SplashScreen';
import LobbyScreen from './screens/LobbyScreen';
import GameScreen from './screens/GameScreen';
import BackgroundBlobs from './components/BackgroundBlobs';
import { ErrorBoundary } from './components/ErrorBoundary';
import Toast from 'react-native-toast-message';
import { COLORS } from './constants';
import { logger } from './utils/logger';

export default function App() {
  const [screen, setScreen] = useState('splash');

  useEffect(() => {
    logger.info(`Navigated to ${screen}`);
    const backAction = () => {
      if (screen === 'game') {
        setScreen('lobby');
        return true;
      }
      if (screen === 'lobby') {
        setScreen('splash');
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [screen]);

  return (
    <ErrorBoundary>
      <View style={styles.container}>
        <BackgroundBlobs />
        <View style={styles.screenContainer}>
          {screen === 'splash' && <SplashScreen goToLobby={() => setScreen('lobby')} />}
          {screen === 'lobby' && <LobbyScreen startGame={() => setScreen('game')} goBack={() => setScreen('splash')} />}
          {screen === 'game' && <GameScreen goBack={() => setScreen('lobby')} />}
        </View>
        {/* Global Toast Component for Error Handling */}
        <Toast />
      </View>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgCream,
  },
  screenContainer: {
    flex: 1,
  }
});