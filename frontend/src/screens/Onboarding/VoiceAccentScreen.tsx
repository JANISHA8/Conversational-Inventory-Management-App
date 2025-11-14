import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, Button, RadioButton, TouchableRipple } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { useSettings } from '../../context/SettingsContext';
import { colors } from '../../theme/colors';

type NavProps = StackNavigationProp<RootStackParamList, 'OnboardingVoice'>;

const accents = [
  { code: 'Neutral', name: 'Neutral' },
  { code: 'NorthIndian', name: 'North Indian' },
  { code: 'SouthIndian', name: 'South Indian' },
  { code: 'WestIndian', name: 'West Indian' },
];

export const VoiceAccentScreen = () => {
  const navigation = useNavigation<NavProps>();
  const { setAccent, accent, completeOnboarding } = useSettings();
  const [selectedAccent, setSelectedAccent] = useState(accent);

  const handleContinue = () => {
    setAccent(selectedAccent);
    completeOnboarding();
    // The AppNavigator will now automatically switch to the Auth flow
  };

  return (
    <View style={styles.container}>
      <Image source={require('../../../assets/icons/mic-accent.png')} style={styles.icon} />
      <Text variant="headlineMedium" style={styles.title}>Voice Recognition</Text>
      <Text variant="bodyLarge" style={styles.subtitle}>Select your accent for better recognition</Text>
      
      <View style={styles.optionsContainer}>
        {accents.map(acc => (
          <TouchableRipple key={acc.code} onPress={() => setSelectedAccent(acc.code as any)}>
            <View style={[styles.option, selectedAccent === acc.code && styles.optionSelected]}>
              <Text style={styles.optionText}>{acc.name}</Text>
              <RadioButton.Android
                value={acc.code}
                status={selectedAccent === acc.code ? 'checked' : 'unchecked'}
                onPress={() => setSelectedAccent(acc.code as any)}
                color={colors.primary}
              />
            </View>
          </TouchableRipple>
        ))}
      </View>
      
      <Button mode="contained" onPress={handleContinue} style={styles.button}>
        Continue
      </Button>
    </View>
  );
};
// ... (Use similar styles as LanguageScreen)