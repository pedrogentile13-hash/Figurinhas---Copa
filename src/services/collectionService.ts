import { UserCollection, UserSticker, Statistics, StickerCategory } from '@/types';
import { STICKERS, STICKER_CATEGORIES } from '@/data/stickers';

export const collectionService = {
  createEmptyCollection(userId: string): UserCollection {
    return {
      userId,
      stickers: {},
      totalHave: 0,
      totalDuplicates: 0,
      totalBrilliant: 0,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  },

  addSticker(collection: UserCollection, stickerId: number, quantity: number = 1, isBrilliant: boolean = false): UserCollection {
    const updated = { ...collection };
    const sticker = STICKERS.find(s => s.id === stickerId);

    if (!sticker) return updated;

    if (!updated.stickers[stickerId]) {
      updated.stickers[stickerId] = {
        stickerId,
        have: 1,
        duplicates: quantity - 1,
        hasBrilliant: isBrilliant,
        markedAt: Date.now()
      };
      updated.totalHave += 1;
      if (quantity > 1) updated.totalDuplicates += quantity - 1;
      if (isBrilliant) updated.totalBrilliant += 1;
    } else {
      // Already have it, add to duplicates
      const oldDuplicates = updated.stickers[stickerId].duplicates;
      updated.stickers[stickerId].duplicates += quantity;
      updated.stickers[stickerId].hasBrilliant = updated.stickers[stickerId].hasBrilliant || isBrilliant;
      updated.totalDuplicates += quantity;
      if (isBrilliant && !oldDuplicates) updated.totalBrilliant += 1;
    }

    updated.updatedAt = Date.now();
    return updated;
  },

  removeSticker(collection: UserCollection, stickerId: number): UserCollection {
    const updated = { ...collection };

    if (updated.stickers[stickerId]) {
      const sticker = updated.stickers[stickerId];
      updated.totalHave -= 1;
      updated.totalDuplicates -= sticker.duplicates;
      if (sticker.hasBrilliant) updated.totalBrilliant -= 1;

      delete updated.stickers[stickerId];
    }

    updated.updatedAt = Date.now();
    return updated;
  },

  addDuplicate(collection: UserCollection, stickerId: number): UserCollection {
    const updated = { ...collection };

    if (updated.stickers[stickerId]) {
      updated.stickers[stickerId].duplicates += 1;
      updated.totalDuplicates += 1;
    }

    updated.updatedAt = Date.now();
    return updated;
  },

  removeDuplicate(collection: UserCollection, stickerId: number): UserCollection {
    const updated = { ...collection };

    if (updated.stickers[stickerId] && updated.stickers[stickerId].duplicates > 0) {
      updated.stickers[stickerId].duplicates -= 1;
      updated.totalDuplicates -= 1;
    }

    updated.updatedAt = Date.now();
    return updated;
  },

  toggleBrilliant(collection: UserCollection, stickerId: number): UserCollection {
    const updated = { ...collection };

    if (updated.stickers[stickerId]) {
      const hadBrilliant = updated.stickers[stickerId].hasBrilliant;
      updated.stickers[stickerId].hasBrilliant = !hadBrilliant;

      if (!hadBrilliant) {
        updated.totalBrilliant += 1;
      } else {
        updated.totalBrilliant -= 1;
      }
    }

    updated.updatedAt = Date.now();
    return updated;
  },

  getStatistics(collection: UserCollection): Statistics {
    const totalStickers = STICKERS.length;
    const have = Object.keys(collection.stickers).length;
    const missing = totalStickers - have;

    const byCategory: Statistics['byCategory'] = {};
    let totalByCategory = 0;
    let haveByCategory = 0;

    for (const category of Object.keys(STICKER_CATEGORIES) as StickerCategory[]) {
      const [min, max] = STICKER_CATEGORIES[category].range;
      const categoryTotal = max - min + 1;
      const categoryHave = Object.values(collection.stickers).filter(s => {
        const sticker = STICKERS.find(st => st.id === s.stickerId);
        return sticker?.category === category;
      }).length;

      byCategory[category] = {
        total: categoryTotal,
        have: categoryHave,
        percentage: (categoryHave / categoryTotal) * 100
      };

      totalByCategory += categoryTotal;
      haveByCategory += categoryHave;
    }

    return {
      total: totalStickers,
      have,
      missing,
      duplicates: collection.totalDuplicates,
      brilliant: collection.totalBrilliant,
      completionPercentage: (have / totalStickers) * 100,
      byCategory
    };
  },

  reset(collection: UserCollection): UserCollection {
    return this.createEmptyCollection(collection.userId);
  }
};
