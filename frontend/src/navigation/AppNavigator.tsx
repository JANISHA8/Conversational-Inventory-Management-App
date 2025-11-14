import React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

// Import all screens
import { LanguageScreen } from '../screens/Onboarding/LanguageScreen';
import { VoiceAccentScreen } from '../screens/Onboarding/VoiceAccentScreen';
import { LoginScreen } from '../screens/Auth/LoginScreen';
import { SignupScreen } from '../screens/Auth/SignupScreen';
import { DashboardScreen } from '../screens/Main/DashboardScreen';
import { InventoryScreen } from '../screens/Main/InventoryScreen';
import { AddItemScreen } from '../screens/Main/AddItemScreen';
import { ReorderAlertsScreen } from '../screens/Main/ReorderAlertsScreen';
import { ReportsScreen } from '../screens/Main/ReportsScreen';
import { AiInsightsScreen } from '../screens/Main/AiInsightsScreen';
import { SettingsScreen } from '../screens/Main/SettingsScreen';
import { GlobalMicButton } from '../components/GlobalMicButton';

import { RootStackParamList, MainAppStackParamList } from './types';
import { View } from 'react-native';

const RootStack = createStackNavigator<RootStackParamList>();
const MainStack = createStackNavigator<MainAppStackParamList>();

// This is the stack for the main app AFTER login
function MainAppNavigator() {
  return (
    <View style={{ flex: 1 }}>
      <MainStack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#FF6F00' }, // Main orange color
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
        <MainStack.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ headerShown: false }} // Custom header on Dashboard
        />
        <MainStack.Screen name="Inventory" component={InventoryScreen} />
        <MainStack.Screen name="AddItem" component={AddItemScreen} options={{ title: 'Add Item' }} />
        <MainStack.Screen name="ReorderAlerts" component={ReorderAlertsScreen} options={{ title: 'Reorder Alerts' }} />
        <MainStack.Screen name="Reports" component={ReportsScreen} />
        <MainStack.Screen name="AiInsights" component={AiInsightsScreen} options={{ title: 'AI Insights' }} />
        <MainStack.Screen name="Settings" component={SettingsScreen} />
      </MainStack.Navigator>
      {/* Global Mic Button floats over all main screens */}
      <GlobalMicButton />
    </View>
  );
}

// This is the main router for the entire app
export function AppNavigator() {
  const { user } = useAuth();
  const { hasCompletedOnboarding } = useSettings();

  return (
    <RootStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
      }}>
      {!hasCompletedOnboarding ? (
        // Onboarding Flow
        <>
          <RootStack.Screen name="OnboardingLanguage" component={LanguageScreen} />
          <RootStack.Screen name="OnboardingVoice" component={VoiceAccentScreen} />
        </>
      ) : !user ? (
        // Auth Flow
        <>
          <RootStack.Screen name="Login" component={LoginScreen} />
          <RootStack.Screen name="Signup" component={SignupScreen} />
        </>
      ) : (
        // Main App
        <RootStack.Screen name="MainApp" component={MainAppNavigator} />
      )}
    </RootStack.Navigator>
  );
}