import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, Button, RadioButton, TouchableRipple } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { useSettings } from '../../context/SettingsContext';
import { colors } from '../../theme/colors';

type NavProps = StackNavigationProp<RootStackParamList, 'OnboardingLanguage'>;

const languages = [
  { code: 'en', name: 'English', sub: 'English' },
  { code: 'hi', name: 'Hindi', sub: 'हिंदी' },
  { code: 'ta', name: 'Tamil', sub: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', sub: 'ગુજરાતી' },
];

export const LanguageScreen = () => {
  const navigation = useNavigation<NavProps>();
  const { setLanguage, language } = useSettings();
  const [selectedLang, setSelectedLang] = useState(language);

  const handleContinue = () => {
    setLanguage(selectedLang);
    navigation.navigate('OnboardingVoice');
  };

  return (
    <View style={styles.container}>
      <Image source={require('../../../assets/icons/language.png')} style={styles.icon} />
      <Text variant="headlineMedium" style={styles.title}>Select Your Language</Text>
      <Text variant="bodyLarge" style={styles.subtitle}>Choose your preferred language for the app</Text>
      
      <View style={styles.optionsContainer}>
        {languages.map(lang => (
          <TouchableRipple key={lang.code} onPress={() => setSelectedLang(lang.code as any)}>
            <View style={[styles.option, selectedLang === lang.code && styles.optionSelected]}>
              <View>
                <Text style={styles.optionText}>{lang.name}</Text>
                <Text style={styles.optionSubText}>{lang.sub}</Text>
              </View>
              <RadioButton.Android
                value={lang.code}
                status={selectedLang === lang.code ? 'checked' : 'unchecked'}
                onPress={() => setSelectedLang(lang.code as any)}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  icon: { width: 64, height: 64, marginBottom: 20 },
  title: { color: colors.text, marginBottom: 8 },
  subtitle: { color: colors.textSecondary, marginBottom: 30 },
  optionsContainer: { width: '100%', marginBottom: 30 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 20,
    marginBottom: 12,
  },
  optionSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
    backgroundColor: '#FFF8E1',
  },
  optionText: { fontSize: 16, fontWeight: 'bold' },
  optionSubText: { fontSize: 14, color: colors.textSecondary },
  button: {
    width: '100%',
    padding: 8,
    borderRadius: 8,
  },
});