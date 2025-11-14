import { useEffect } from 'react';
import { useVoiceStore } from '../context/VoiceContext';
import { IntentEngine, AppIntent } from '../services/IntentEngine';

// This hook provides a clean way for components to subscribe to intents
export const useVoiceAssistant = (
  onIntent: (intent: AppIntent) => void
) => {
  const { onIntentDetected } = useVoiceStore.getState(); // Get the method from the store

  useEffect(() => {
    // onIntentDetected returns an 'unsubscribe' function
    const unsubscribe = onIntentDetected(onIntent);

    // Clean up the subscription when the component unmounts
    return () => {
      unsubscribe();
    };
  }, [onIntent, onIntentDetected]);

  // Expose state and actions from the store
  const isListening = useVoiceStore(state => state.isListening);
  const transcript = useVoiceStore(state => state.transcript);

  return { isListening, transcript };
};