import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { FAB, useTheme, Text } from 'react-native-paper';
import { useVoiceStore } from '../context/VoiceContext';
import { useSettings } from '../context/SettingsContext';
import { colors } from '../theme/colors';

export const GlobalMicButton = () => {
  const { isListening, transcript, startListening, stopListening } = useVoiceStore();
  const { language, accent } = useSettings();
  const theme = useTheme();

  const handlePress = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening(language, accent);
    }
  };

  return (
    <>
      {/* Listening UI Overlay */}
      {isListening && (
        <View style={styles.overlay}>
          <Text style={styles.transcriptText}>
            {transcript || 'Listening...'}
          </Text>
          <Text style={styles.aiResponseText}>
            {useVoiceStore.getState().aiResponse}
          </Text>
        </View>
      )}
      
      {/* Floating Button */}
      <FAB
        icon={isListening ? 'stop' : 'microphone'}
        style={[
          styles.fab,
          { backgroundColor: isListening ? theme.colors.error : colors.primary },
        ]}
        color="#fff"
        onPress={handlePress}
      />
    </>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    borderRadius: 28,
  },
  overlay: {
    position: 'absolute',
    bottom: 100, // Position above the FAB
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 12,
    padding: 16,
  },
  transcriptText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  aiResponseText: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});