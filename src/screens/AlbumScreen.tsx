import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  SafeAreaView,
  Pressable,
  Modal,
  ScrollView
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useCollection } from '@/hooks/useCollection';
import { Header } from '@/components/Header';
import { StickerCard } from '@/components/StickerCard';
import { Button } from '@/components/Button';
import { getStickersByCategory, STICKER_CATEGORIES, STICKERS } from '@/data/stickers';
import { StickerCategory } from '@/types';

const COLUMNS = 3;

export function AlbumScreen() {
  const theme = useTheme();
  const { collection, addSticker, removeSticker, addDuplicate, toggleBrilliant } =
    useCollection();
  const [selectedCategory, setSelectedCategory] = useState<StickerCategory>('especiais');
  const [detailModal, setDetailModal] = useState<number | null>(null);

  if (!collection) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header title="Carregando..." />
      </SafeAreaView>
    );
  }

  const categoryStickers = getStickersByCategory(selectedCategory);
  const categoryStats = STICKER_CATEGORIES[selectedCategory];

  const handleStickerPress = (stickerId: number) => {
    setDetailModal(stickerId);
  };

  const toggleSticker = (stickerId: number) => {
    const userSticker = collection.stickers[stickerId];
    if (userSticker) {
      removeSticker(stickerId);
    } else {
      addSticker(stickerId);
    }
    setDetailModal(null);
  };

  const renderSticker = ({ item }: { item: any }) => {
    const userSticker = collection.stickers[item.id];
    return (
      <View style={[styles.gridItem, { flex: 1 / COLUMNS }]}>
        <StickerCard
          number={item.number}
          name={item.name}
          rarity={item.rarity}
          isHave={!!userSticker}
          duplicates={userSticker?.duplicates || 0}
          hasBrilliant={userSticker?.hasBrilliant || false}
          onPress={() => handleStickerPress(item.id)}
        />
      </View>
    );
  };

  const selectedSticker = STICKERS.find(s => s.id === detailModal);
  const userSticker = detailModal ? collection.stickers[detailModal] : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header
        title="Álbum"
        subtitle={`${collection.stickers ? Object.keys(collection.stickers).length : 0}/${STICKERS.length}`}
      />

      {/* Category Tabs */}
      <View style={[styles.tabsContainer, { borderBottomColor: theme.colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(Object.keys(STICKER_CATEGORIES) as StickerCategory[]).map((category) => (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                styles.tab,
                {
                  borderBottomColor:
                    selectedCategory === category
                      ? theme.colors.primary
                      : 'transparent'
                }
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color:
                      selectedCategory === category
                        ? theme.colors.primary
                        : theme.colors.textSecondary,
                    fontWeight: selectedCategory === category ? '700' : '500'
                  }
                ]}
              >
                {STICKER_CATEGORIES[category].icon} {STICKER_CATEGORIES[category].name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Stickers Grid */}
      <FlatList
        data={categoryStickers}
        renderItem={renderSticker}
        keyExtractor={(item) => item.id.toString()}
        numColumns={COLUMNS}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />

      {/* Detail Modal */}
      <Modal
        visible={!!detailModal}
        transparent
        animationType="fade"
        onRequestClose={() => setDetailModal(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setDetailModal(null)}
        >
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.colors.background }
            ]}
          >
            {selectedSticker && (
              <>
                <View
                  style={[
                    styles.modalImage,
                    {
                      backgroundColor: userSticker
                        ? selectedSticker.rarity === 'brilhante'
                          ? theme.colors.gold
                          : selectedSticker.rarity === 'rara'
                            ? '#FF6B6B'
                            : theme.colors.primary
                        : theme.colors.border
                    }
                  ]}
                >
                  <Text style={styles.placeholderIcon}>
                    {userSticker && selectedSticker.rarity === 'brilhante' ? '✨' : ''}
                  </Text>
                </View>

                <View style={styles.modalInfo}>
                  <Text style={[styles.modalNumber, { color: theme.colors.text }]}>
                    Figurinha #{selectedSticker.number}
                  </Text>
                  <Text style={[styles.modalName, { color: theme.colors.text }]}>
                    {selectedSticker.name}
                  </Text>
                  <Text
                    style={[
                      styles.modalRarity,
                      {
                        color:
                          selectedSticker.rarity === 'brilhante'
                            ? theme.colors.gold
                            : selectedSticker.rarity === 'rara'
                              ? '#FF6B6B'
                              : theme.colors.primary
                      }
                    ]}
                  >
                    Raridade:{' '}
                    {selectedSticker.rarity === 'brilhante'
                      ? '✨ Brilhante'
                      : selectedSticker.rarity === 'rara'
                        ? '🔴 Rara'
                        : 'Normal'}
                  </Text>

                  {userSticker && (
                    <>
                      <View style={styles.duplicatesSection}>
                        <Text style={[styles.label, { color: theme.colors.text }]}>
                          Minhas cópias: {userSticker.duplicates}
                        </Text>
                        <View style={styles.duplicatesActions}>
                          <Button
                            title="-"
                            onPress={() => {}}
                            size="small"
                            variant="secondary"
                          />
                          <Button
                            title="+"
                            onPress={() => addDuplicate(detailModal!)}
                            size="small"
                          />
                        </View>
                      </View>

                      <Button
                        title={
                          userSticker.hasBrilliant
                            ? 'Remover Efeito Brilhante'
                            : 'Marcar como Brilhante'
                        }
                        onPress={() => toggleBrilliant(detailModal!)}
                        variant={userSticker.hasBrilliant ? 'danger' : 'secondary'}
                      />
                    </>
                  )}

                  <Button
                    title={userSticker ? '❌ Remover' : '✓ Adicionar'}
                    onPress={() => toggleSticker(selectedSticker.id)}
                    variant={userSticker ? 'danger' : 'primary'}
                  />
                </View>
              </>
            )}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  tabsContainer: {
    borderBottomWidth: 1,
    paddingHorizontal: 16
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 3,
    marginRight: 8
  },
  tabText: {
    fontSize: 14
  },
  listContent: {
    padding: 8
  },
  columnWrapper: {
    gap: 8,
    marginBottom: 8
  },
  gridItem: {
    aspectRatio: 3 / 4
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    borderRadius: 16,
    padding: 20,
    width: '85%',
    maxHeight: '80%'
  },
  modalImage: {
    height: 200,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  placeholderIcon: {
    fontSize: 80
  },
  modalInfo: {
    gap: 12
  },
  modalNumber: {
    fontSize: 12,
    fontWeight: '600'
  },
  modalName: {
    fontSize: 18,
    fontWeight: '700'
  },
  modalRarity: {
    fontSize: 14,
    fontWeight: '600'
  },
  duplicatesSection: {
    gap: 8
  },
  label: {
    fontSize: 12,
    fontWeight: '600'
  },
  duplicatesActions: {
    flexDirection: 'row',
    gap: 8
  }
});
