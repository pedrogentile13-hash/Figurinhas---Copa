export type StickerCategory = 'especiais' | 'bola-paises' | 'historia';

export interface Sticker {
  id: number;
  number: number;
  name: string;
  category: StickerCategory;
  imageUrl: string;
  rarity: 'normal' | 'rara' | 'brilhante';
}

export interface UserSticker {
  stickerId: number;
  have: number;
  duplicates: number;
  hasBrilliant: boolean;
  markedAt: number;
}

export interface UserCollection {
  userId: string;
  email?: string;
  stickers: Record<number, UserSticker>;
  totalHave: number;
  totalDuplicates: number;
  totalBrilliant: number;
  createdAt: number;
  updatedAt: number;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoUrl?: string;
  qrCodeData: string;
  createdAt: number;
}

export interface StickerTrade {
  id: string;
  initiatorId: string;
  receiverId: string;
  initiatorStickers: number[]; // IDs das figurinhas que vai dar
  receiverStickers: number[]; // IDs das figurinhas que quer
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: number;
  completedAt?: number;
}

export interface Friend {
  userId: string;
  email: string;
  displayName: string;
  photoUrl?: string;
  qrCodeData: string;
  addedAt: number;
}

export interface Statistics {
  total: number;
  have: number;
  missing: number;
  duplicates: number;
  brilliant: number;
  completionPercentage: number;
  byCategory: {
    [key in StickerCategory]: {
      total: number;
      have: number;
      percentage: number;
    };
  };
}
