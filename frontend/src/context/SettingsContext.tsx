import React, { createContext, useState, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'; // We use this for small state

type Language = 'en' | 'hi' | 'ta' | 'gu';
type Accent = 'Neutral' | 'NorthIndian' | 'SouthIndian' | 'WestIndian';

interface SettingsContextType {
  language: Language;
  accent: Accent;
  hasCompletedOnboarding: boolean;
  setLanguage: (lang: Language) => void;
  setAccent: (accent: Accent) => void;
  completeOnboarding: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  // TODO: Load initial state from AsyncStorage
  const [language, setLanguageState] = useState<Language>('en');
  const [accent, setAccentState] = useState<Accent>('Neutral');
  const [hasCompletedOnboarding, setOnboarding] = useState(false);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    // TODO: Save to AsyncStorage
  };

  const setAccent = (accent: Accent) => {
    setAccentState(accent);
    // TODO: Save to AsyncStorage
  };

  const completeOnboarding = () => {
    setOnboarding(true);
    // TODO: Save to AsyncStorage
  };

  return (
    <SettingsContext.Provider
      value={{
        language,
        accent,
        hasCompletedOnboarding,
        setLanguage,
        setAccent,
        completeOnboarding,
      }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
};