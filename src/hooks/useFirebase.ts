import { useCallback } from 'react';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  QueryConstraint
} from 'firebase/firestore';
import { db } from '@/services/firebase';
import { UserCollection, User } from '@/types';

export function useFirebase() {
  // User operations
  const saveUserToCloud = useCallback(
    async (user: User) => {
      try {
        const userRef = doc(db, 'users', user.id);
        await setDoc(userRef, {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
          photoUrl: user.photoUrl,
          qrCodeData: user.qrCodeData,
          createdAt: user.createdAt
        });
        return true;
      } catch (error) {
        console.error('Error saving user:', error);
        return false;
      }
    },
    []
  );

  const getUserFromCloud = useCallback(
    async (userId: string) => {
      try {
        const userRef = doc(db, 'users', userId);
        const snapshot = await getDoc(userRef);
        return snapshot.exists() ? (snapshot.data() as User) : null;
      } catch (error) {
        console.error('Error getting user:', error);
        return null;
      }
    },
    []
  );

  // Collection operations
  const saveCollectionToCloud = useCallback(
    async (collection: UserCollection) => {
      try {
        const collRef = doc(db, 'collections', collection.userId);
        await setDoc(collRef, {
          userId: collection.userId,
          stickers: collection.stickers,
          totalHave: collection.totalHave,
          totalDuplicates: collection.totalDuplicates,
          totalBrilliant: collection.totalBrilliant,
          createdAt: collection.createdAt,
          updatedAt: collection.updatedAt
        });
        return true;
      } catch (error) {
        console.error('Error saving collection:', error);
        return false;
      }
    },
    []
  );

  const getCollectionFromCloud = useCallback(
    async (userId: string) => {
      try {
        const collRef = doc(db, 'collections', userId);
        const snapshot = await getDoc(collRef);
        return snapshot.exists() ? (snapshot.data() as UserCollection) : null;
      } catch (error) {
        console.error('Error getting collection:', error);
        return null;
      }
    },
    []
  );

  // Query operations
  const queryUsers = useCallback(
    async (...constraints: QueryConstraint[]) => {
      try {
        const q = query(collection(db, 'users'), ...constraints);
        const snapshot = await getDocs(q);
        return snapshot.docs.map((doc) => doc.data() as User);
      } catch (error) {
        console.error('Error querying users:', error);
        return [];
      }
    },
    []
  );

  // Friend operations
  const addFriend = useCallback(
    async (userId: string, friendData: any) => {
      try {
        const friendRef = doc(db, 'friends', userId, 'friends', friendData.userId);
        await setDoc(friendRef, {
          ...friendData,
          addedAt: Date.now()
        });
        return true;
      } catch (error) {
        console.error('Error adding friend:', error);
        return false;
      }
    },
    []
  );

  const getFriends = useCallback(
    async (userId: string) => {
      try {
        const friendsRef = collection(db, 'friends', userId, 'friends');
        const snapshot = await getDocs(friendsRef);
        return snapshot.docs.map((doc) => doc.data());
      } catch (error) {
        console.error('Error getting friends:', error);
        return [];
      }
    },
    []
  );

  // Trade operations
  const createTrade = useCallback(
    async (tradeData: any) => {
      try {
        const tradeRef = doc(collection(db, 'trades'));
        await setDoc(tradeRef, {
          ...tradeData,
          createdAt: Date.now()
        });
        return tradeRef.id;
      } catch (error) {
        console.error('Error creating trade:', error);
        return null;
      }
    },
    []
  );

  const updateTrade = useCallback(
    async (tradeId: string, updates: any) => {
      try {
        const tradeRef = doc(db, 'trades', tradeId);
        await updateDoc(tradeRef, updates);
        return true;
      } catch (error) {
        console.error('Error updating trade:', error);
        return false;
      }
    },
    []
  );

  return {
    // User
    saveUserToCloud,
    getUserFromCloud,
    // Collection
    saveCollectionToCloud,
    getCollectionFromCloud,
    // Query
    queryUsers,
    // Friends
    addFriend,
    getFriends,
    // Trades
    createTrade,
    updateTrade
  };
}
