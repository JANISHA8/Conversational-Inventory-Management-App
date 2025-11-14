// This defines all the screens in your app
export type RootStackParamList = {
  // Onboarding Flow
  OnboardingLanguage: undefined;
  OnboardingVoice: undefined;

  // Auth Flow
  Login: undefined;
  Signup: undefined;

  // Main App Flow (as a nested stack)
  MainApp: undefined;
};

// This defines the screens INSIDE the main app
export type MainAppStackParamList = {
  Dashboard: undefined;
  Inventory: undefined;
  AddItem: {
    // Pre-fill parameters from voice command
    name?: string;
    quantity?: number;
    unit?: string;
  };
  ReorderAlerts: undefined;
  Reports: undefined;
  AiInsights: undefined;
  Settings: undefined;
};