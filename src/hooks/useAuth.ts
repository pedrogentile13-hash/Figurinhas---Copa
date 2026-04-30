import { create } from 'zustand';
import { User } from '@/types';
import { storageService } from '@/services/storage';
import crypto from 'crypto';

interface AuthStore {
  user: User | null;
  isLoading: boolean;
  isSignedIn: boolean;

  // Actions
  signInAnonymously: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  loadUser: () => Promise<void>;
}

// Generate QR Code data (JSON stringified with userId and email)
function generateQRCodeData(userId: string, email: string): string {
  return JSON.stringify({
    userId,
    email,
    timestamp: Date.now()
  });
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isLoading: false,
  isSignedIn: false,

  signInAnonymously: async () => {
    set({ isLoading: true });
    try {
      // Generate anonymous user
      const userId = `anon_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      const email = `${userId}@figurinhas-anonimo.local`;
      const qrCodeData = generateQRCodeData(userId, email);

      const user: User = {
        id: userId,
        email,
        displayName: 'Usuário Anônimo',
        photoUrl: undefined,
        qrCodeData,
        createdAt: Date.now()
      };

      await storageService.saveUser(user);
      set({ user, isSignedIn: true, isLoading: false });
    } catch (error) {
      console.error('Error signing in anonymously:', error);
      set({ isLoading: false });
    }
  },

  signInWithGoogle: async () => {
    set({ isLoading: true });
    try {
      // TODO: Implement Google Sign-In with Firebase
      // For now, simulate a Google sign-in
      const userId = `google_${Date.now()}`;
      const email = `user${Math.random().toString(36).substring(7)}@gmail.com`;
      const qrCodeData = generateQRCodeData(userId, email);

      const user: User = {
        id: userId,
        email,
        displayName: 'Usuário Google',
        photoUrl: 'https://example.com/photo.jpg',
        qrCodeData,
        createdAt: Date.now()
      };

      await storageService.saveUser(user);
      set({ user, isSignedIn: true, isLoading: false });
    } catch (error) {
      console.error('Error signing in with Google:', error);
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    try {
      await storageService.deleteUser();
      set({ user: null, isSignedIn: false });
    } catch (error) {
      console.error('Error signing out:', error);
    }
  },

  loadUser: async () => {
    set({ isLoading: true });
    try {
      const user = await storageService.getUser();
      set({
        user,
        isSignedIn: !!user,
        isLoading: false
      });
    } catch (error) {
      console.error('Error loading user:', error);
      set({ isLoading: false });
    }
  }
}));

export function useAuth() {
  return useAuthStore();
}
