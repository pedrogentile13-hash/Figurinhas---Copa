import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserCollection, User } from '@/types';

const COLLECTION_KEY = '@figurinhas_collection';
const USER_KEY = '@figurinhas_user';
const THEME_KEY = '@figurinhas_theme';

export const storageService = {
  // Collection
  async getCollection(userId: string): Promise<UserCollection | null> {
    try {
      const data = await AsyncStorage.getItem(`${COLLECTION_KEY}_${userId}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting collection:', error);
      return null;
    }
  },

  async saveCollection(collection: UserCollection): Promise<void> {
    try {
      await AsyncStorage.setItem(
        `${COLLECTION_KEY}_${collection.userId}`,
        JSON.stringify(collection)
      );
    } catch (error) {
      console.error('Error saving collection:', error);
    }
  },

  async deleteCollection(userId: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`${COLLECTION_KEY}_${userId}`);
    } catch (error) {
      console.error('Error deleting collection:', error);
    }
  },

  // User
  async getUser(): Promise<User | null> {
    try {
      const data = await AsyncStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async saveUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  async deleteUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(USER_KEY);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  },

  // Theme
  async getTheme(): Promise<'light' | 'dark'> {
    try {
      const theme = await AsyncStorage.getItem(THEME_KEY);
      return (theme as 'light' | 'dark') || 'light';
    } catch (error) {
      console.error('Error getting theme:', error);
      return 'light';
    }
  },

  async setTheme(theme: 'light' | 'dark'): Promise<void> {
    try {
      await AsyncStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error('Error setting theme:', error);
    }
  },

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const figurinhasKeys = keys.filter(key =>
        key.startsWith('@figurinhas')
      );
      await AsyncStorage.multiRemove(figurinhasKeys);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};
