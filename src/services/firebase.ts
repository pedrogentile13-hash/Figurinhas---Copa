import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'AIzaSyDemoKey123456789',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'figurinhas-copa-2026.firebaseapp.com',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'figurinhas-copa-2026',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'figurinhas-copa-2026.appspot.com',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '123456789',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '1:123456789:web:abcdef123456789'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Database structure (Firestore):
/*
collections:
  - users/
    - {userId}/
      - id: string
      - email: string
      - displayName: string
      - photoUrl: string
      - qrCodeData: string (stringified JSON with userId and email)
      - createdAt: timestamp

  - collections/
    - {userId}/
      - stickers: {
          {stickerId}: {
            stickerId: number,
            have: number,
            duplicates: number,
            hasBrilliant: boolean,
            markedAt: timestamp
          }
        }
      - totalHave: number
      - totalDuplicates: number
      - totalBrilliant: number
      - createdAt: timestamp
      - updatedAt: timestamp

  - friends/
    - {userId}/
      - {friendId}/
        - userId: string
        - email: string
        - displayName: string
        - photoUrl: string
        - qrCodeData: string
        - addedAt: timestamp

  - trades/
    - {tradeId}:
      - id: string
      - initiatorId: string
      - receiverId: string
      - initiatorStickers: number[]
      - receiverStickers: number[]
      - status: 'pending' | 'accepted' | 'rejected' | 'completed'
      - createdAt: timestamp
      - completedAt: timestamp
*/
