import axios, { AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

console.log('🔧 API Configuration:', {
  API_BASE_URL,
  ENV: import.meta.env.VITE_API_URL ? 'From .env' : 'Default (localhost:3001)',
});

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

// Add request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    const fullUrl = `${config.baseURL}${config.url}`;
    console.log('%c📤 API Request', 'color: blue; font-weight: bold;', {
      method: config.method?.toUpperCase(),
      url: fullUrl,
      timestamp: new Date().toISOString(),
    });
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log('%c✅ API Response', 'color: green; font-weight: bold;', {
      status: response.status,
      statusText: response.statusText,
      data: response.data,
      timestamp: new Date().toISOString(),
    });
    return response;
  },
  (error: AxiosError) => {
    const errorInfo = {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      code: error.code,
      url: error.config?.url,
    };
    
    console.error('%c❌ API Error', 'color: red; font-weight: bold;', errorInfo);
    
    return Promise.reject(error);
  }
);

export interface AskAIRequest {
  query: string;
}

export interface AskAIResponse {
  response: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
}

/**
 * Ask the AI a question using the Groq API
 */
export const askAI = async (query: string): Promise<string> => {
  try {
    const response = await apiClient.post<AskAIResponse>('/api/ask', {
      query,
    });
    return response.data.response;
  } catch (error) {
    if (error instanceof AxiosError) {
      let userMessage = 'Failed to get AI response';
      let details = '';

      // Detailed error messages based on error type
      if (error.code === 'ECONNREFUSED') {
        userMessage = 'Backend is not available';
        details = `Cannot connect to ${API_BASE_URL}/api/ask. Make sure the backend is running.`;
      } else if (error.code === 'ENOTFOUND') {
        userMessage = 'Cannot reach backend server';
        details = `DNS lookup failed for ${API_BASE_URL}`;
      } else if (error.response?.status === 400) {
        userMessage = 'Invalid request to AI service';
        details = error.response.data?.error || 'Bad request format';
      } else if (error.response?.status === 500) {
        userMessage = 'Backend server error';
        details = 'The backend encountered an error. Check GROQ_API_KEY is valid.';
      } else if (error.response?.status === 503) {
        userMessage = 'Backend temporarily unavailable';
        details = 'The Groq API service might be temporarily down';
      } else if (error.code === 'ECONNABORTED') {
        userMessage = 'Request timeout';
        details = 'Backend took too long to respond. Try a shorter query.';
      } else if (error.message.includes('Network Error')) {
        userMessage = 'Network connection error';
        details = 'Check your internet connection and firewall settings';
      }

      const fullError = `${userMessage}. ${details}`;
      console.error('%c⚠️ Error Details:', 'color: orange; font-weight: bold;', {
        code: error.code,
        status: error.response?.status,
        message: error.message,
        userMessage,
        details,
      });
      
      throw new Error(fullError);
    }
    
    console.error('Unexpected error:', error);
    throw new Error('Unexpected error. Check console for details.');
  }
};

/**
 * Check backend health
 */
export const checkHealth = async (): Promise<HealthResponse> => {
  try {
    const response = await apiClient.get<HealthResponse>('/health');
    console.log('%c✅ Backend Connected', 'color: green; font-weight: bold;', 
      `Status: ${response.data.status} at ${API_BASE_URL}`);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      console.error('%c❌ Backend Connection Failed', 'color: red; font-weight: bold;', {
        url: API_BASE_URL,
        error: error.code || error.message,
      });
      throw new Error(`Cannot connect to backend at ${API_BASE_URL}`);
    }
    throw error;
  }
};

/**
 * Check backend connection and return status
 * Non-blocking version that returns status without throwing
 */
export const verifyBackendConnection = async (): Promise<{
  connected: boolean;
  url: string;
  error?: string;
}> => {
  try {
    await checkHealth();
    return { connected: true, url: API_BASE_URL };
  } catch (error) {
    return {
      connected: false,
      url: API_BASE_URL,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

export default apiClient;
