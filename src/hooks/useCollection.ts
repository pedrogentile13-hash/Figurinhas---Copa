import { create } from 'zustand';
import { UserCollection, Statistics } from '@/types';
import { collectionService } from '@/services/collectionService';
import { storageService } from '@/services/storage';

interface CollectionStore {
  collection: UserCollection | null;
  isLoading: boolean;
  statistics: Statistics | null;

  // Actions
  initializeCollection: (userId: string) => Promise<void>;
  addSticker: (stickerId: number, quantity?: number, isBrilliant?: boolean) => Promise<void>;
  removeSticker: (stickerId: number) => Promise<void>;
  addDuplicate: (stickerId: number) => Promise<void>;
  removeDuplicate: (stickerId: number) => Promise<void>;
  toggleBrilliant: (stickerId: number) => Promise<void>;
  resetCollection: () => Promise<void>;
  syncToCloud: () => Promise<void>;
  loadFromCloud: (userId: string) => Promise<void>;
}

export const useCollectionStore = create<CollectionStore>((set, get) => ({
  collection: null,
  isLoading: false,
  statistics: null,

  initializeCollection: async (userId: string) => {
    set({ isLoading: true });
    try {
      let collection = await storageService.getCollection(userId);
      if (!collection) {
        collection = collectionService.createEmptyCollection(userId);
        await storageService.saveCollection(collection);
      }
      const statistics = collectionService.getStatistics(collection);
      set({ collection, statistics, isLoading: false });
    } catch (error) {
      console.error('Error initializing collection:', error);
      set({ isLoading: false });
    }
  },

  addSticker: async (stickerId: number, quantity = 1, isBrilliant = false) => {
    const { collection } = get();
    if (!collection) return;

    const updated = collectionService.addSticker(collection, stickerId, quantity, isBrilliant);
    const statistics = collectionService.getStatistics(updated);

    set({ collection: updated, statistics });
    await storageService.saveCollection(updated);
  },

  removeSticker: async (stickerId: number) => {
    const { collection } = get();
    if (!collection) return;

    const updated = collectionService.removeSticker(collection, stickerId);
    const statistics = collectionService.getStatistics(updated);

    set({ collection: updated, statistics });
    await storageService.saveCollection(updated);
  },

  addDuplicate: async (stickerId: number) => {
    const { collection } = get();
    if (!collection) return;

    const updated = collectionService.addDuplicate(collection, stickerId);
    const statistics = collectionService.getStatistics(updated);

    set({ collection: updated, statistics });
    await storageService.saveCollection(updated);
  },

  removeDuplicate: async (stickerId: number) => {
    const { collection } = get();
    if (!collection) return;

    const updated = collectionService.removeDuplicate(collection, stickerId);
    const statistics = collectionService.getStatistics(updated);

    set({ collection: updated, statistics });
    await storageService.saveCollection(updated);
  },

  toggleBrilliant: async (stickerId: number) => {
    const { collection } = get();
    if (!collection) return;

    const updated = collectionService.toggleBrilliant(collection, stickerId);
    const statistics = collectionService.getStatistics(updated);

    set({ collection: updated, statistics });
    await storageService.saveCollection(updated);
  },

  resetCollection: async () => {
    const { collection } = get();
    if (!collection) return;

    const updated = collectionService.reset(collection);
    const statistics = collectionService.getStatistics(updated);

    set({ collection: updated, statistics });
    await storageService.saveCollection(updated);
  },

  syncToCloud: async () => {
    const { collection } = get();
    if (!collection) return;
    // TODO: Implement Firebase sync
    console.log('Syncing to cloud:', collection);
  },

  loadFromCloud: async (userId: string) => {
    // TODO: Implement Firebase load
    console.log('Loading from cloud for user:', userId);
    await get().initializeCollection(userId);
  }
}));

export function useCollection() {
  return useCollectionStore();
}
