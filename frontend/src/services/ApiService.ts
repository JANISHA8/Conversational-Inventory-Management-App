import axios from 'axios';
import { AiInsightsResponse } from '../types';

// Get the API URL from environment variables
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// We can add an interceptor to attach the auth token
apiClient.interceptors.request.use(async (config) => {
  // const token = await AsyncStorage.getItem('userToken');
  const token = 'mock-jwt-token-xyz'; // Get from secure storage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- API Methods ---

const fetchAiInsights = async (): Promise<AiInsightsResponse> => {
  try {
    const response = await apiClient.get('/insights');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch AI insights:', error);
    throw error;
  }
};

const fetchAgoraToken = async (channelName: string): Promise<string> => {
  try {
    const response = await apiClient.get(`/agora/token?channelName=${channelName}`);
    return response.data.token;
  } catch (error) {
    console.error('Failed to fetch Agora token:', error);
    throw error;
  }
};

// ... other methods like login, signup

export const ApiService = {
  fetchAiInsights,
  fetchAgoraToken,
};