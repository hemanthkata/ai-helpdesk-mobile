import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import api from '../services/api';

interface AuthState {
  isLoading: boolean;
  isSignout: boolean;
  userToken?: string;
  user?: any;
}

interface AuthContextType {
  state: AuthState;
  authContext: {
    signIn: (email: string, password: string) => Promise<void>;
    signUp: (email: string, password: string, name: string) => Promise<void>;
    signOut: () => Promise<void>;
    signUp: (credentials: any) => Promise<void>;
  };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialState: AuthState = {
  isLoading: true,
  isSignout: false,
};

type AuthAction = 
  | { type: 'RESTORE_TOKEN'; payload: string | null }
  | { type: 'SIGN_IN'; payload: string }
  | { type: 'SIGN_OUT' }
  | { type: 'SIGN_UP'; payload: string };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        isLoading: false,
        userToken: action.payload || undefined,
      };
    case 'SIGN_IN':
      return {
        ...state,
        isSignout: false,
        userToken: action.payload,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isSignout: true,
        userToken: undefined,
      };
    case 'SIGN_UP':
      return {
        ...state,
        isSignout: false,
        userToken: action.payload,
      };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken;
      try {
        userToken = await SecureStore.getItemAsync('userToken');
      } catch (e) {
        console.error('Failed to restore token:', e);
      }
      dispatch({ type: 'RESTORE_TOKEN', payload: userToken });
    };

    bootstrapAsync();
  }, []);

  const authContext = {
    signIn: async (email: string, password: string) => {
      try {
        const response = await api.post('/auth/login', { username: email, password });
        const token = response.data.access_token;
        
        await SecureStore.setItemAsync('userToken', token);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        dispatch({ type: 'SIGN_IN', payload: token });
      } catch (error) {
        throw new Error('Login failed');
      }
    },
    signUp: async (email: string, password: string, name: string) => {
      try {
        const response = await api.post('/auth/register', { 
          email, 
          password,
          name,
        });
        const token = response.data.access_token;
        
        await SecureStore.setItemAsync('userToken', token);
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        dispatch({ type: 'SIGN_UP', payload: token });
      } catch (error) {
        throw new Error('Registration failed');
      }
    },
    signOut: async () => {
      try {
        await SecureStore.deleteItemAsync('userToken');
        delete api.defaults.headers.common['Authorization'];
        dispatch({ type: 'SIGN_OUT' });
      } catch (error) {
        throw new Error('Sign out failed');
      }
    },
  };

  return (
    <AuthContext.Provider value={{ state, authContext }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// Export context for wrapping in App
export const AuthContext_Provider = ({ children }: { children: ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);

export default AuthContext;
