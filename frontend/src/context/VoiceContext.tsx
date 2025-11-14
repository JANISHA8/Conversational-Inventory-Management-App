import create from 'zustand';
import { voiceAgentService } from '../services/VoiceAgentService';
import { IntentEngine, AppIntent } from '../services/IntentEngine';
import { Audio } from 'expo-av';

interface VoiceState {
  isListening: boolean;
  transcript: string;
  aiResponse: string;
  startListening: (language: string, accent: string) => void;
  stopListening: () => void;
  onIntentDetected: (callback: (intent: AppIntent) => void) => void;
}

let intentCallback: (intent: AppIntent) => void = () => {};
const ttsSound = new Audio.Sound();

export const useVoiceStore = create<VoiceState>((set, get) => ({
  isListening: false,
  transcript: '',
  aiResponse: '',
  
  onIntentDetected: (callback) => {
    intentCallback = callback;
  },

  startListening: async (language, accent) => {
    set({ isListening: true, transcript: '', aiResponse: '' });
    
    // 1. Hook up Agora listeners
    voiceAgentService.onTranscription(event => {
      set({ transcript: event.transcript });
      if (event.isFinal) {
        // 2. Process final transcript with Intent Engine
        const intent = IntentEngine.parse(event.transcript);
        // 3. Fire the intent for the app to handle
        intentCallback(intent);
      }
    });

    voiceAgentService.onAIResponse(async event => {
      set({ aiResponse: event.textResponse });
      // 4. Play back the AI's TTS response
      if (event.ttsUrl) {
        try {
          await ttsSound.unloadAsync();
          await ttsSound.loadAsync({ uri: event.ttsUrl });
          await ttsSound.playAsync();
        } catch (e) {
          console.error('Error playing TTS', e);
        }
      }
    });

    // 5. Start the Agora session
    await voiceAgentService.startSession(language, accent);
  },

  stopListening: async () => {
    await voiceAgentService.stopSession();
    await ttsSound.unloadAsync();
    set({ isListening: false });
  },
}));