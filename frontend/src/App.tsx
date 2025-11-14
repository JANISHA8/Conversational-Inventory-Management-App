import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './navigation/AppNavigator';
import { paperTheme } from './theme/paperTheme';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { DatabaseService } from './services/DatabaseService';

// Initialize the database
DatabaseService.init()
  .then(() => console.log('Database initialized'))
  .catch(err => console.error('Database init failed:', err));

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <AuthProvider>
          <SettingsProvider>
            <NavigationContainer>
              <AppNavigator />
              <StatusBar style="auto" />
            </NavigationContainer>
          </SettingsProvider>
        </AuthProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}