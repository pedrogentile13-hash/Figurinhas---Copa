import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Text,
  Modal,
  Pressable,
  FlatList
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useCollection } from '@/hooks/useCollection';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/Header';
import { Button } from '@/components/Button';
import { STICKERS } from '@/data/stickers';

export function TradeScreen() {
  const theme = useTheme();
  const { collection } = useCollection();
  const { user } = useAuth();
  const [showQRCode, setShowQRCode] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [friendCollection, setFriendCollection] = useState<any>(null);
  const [compareModal, setCompareModal] = useState(false);

  if (!collection || !user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header title="Carregando..." />
      </SafeAreaView>
    );
  }

  // Calculate what we have that friend needs
  const ourDuplicates = Object.entries(collection.stickers)
    .filter(([_, s]: any) => s.duplicates > 0)
    .map(([id]: any) => parseInt(id));

  // Simulate friend collection for demo
  const friendHas = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

  // What we have that they need
  const canGive = Object.keys(collection.stickers)
    .map(id => parseInt(id))
    .filter(id => friendHas.includes(id) && ourDuplicates.includes(id));

  // What we need that they have
  const canReceive = friendHas.filter(id => !collection.stickers[id]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Trocas" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* QR Code Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Meu QR Code
          </Text>
          <View
            style={[
              styles.qrCard,
              { backgroundColor: theme.colors.surface }
            ]}
          >
            <View
              style={[
                styles.qrPlaceholder,
                { backgroundColor: theme.colors.border }
              ]}
            >
              <Text style={styles.qrText}>📱</Text>
            </View>
            <Text style={[styles.qrInfo, { color: theme.colors.textSecondary }]}>
              Compartilhe este QR Code com seus amigos para fazer trocas
            </Text>
          </View>
          <Button
            title="📸 Mostrar QR Code Grande"
            onPress={() => setShowQRCode(true)}
          />
        </View>

        {/* Scanner Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Escanear QR Code
          </Text>
          <Button
            title="🔍 Escanear QR de Amigo"
            onPress={() => setShowScanner(true)}
            variant="secondary"
          />
        </View>

        {/* Trade Summary */}
        {friendCollection && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              Resumo de Trocas
            </Text>
            <View
              style={[
                styles.tradeCard,
                { borderColor: theme.colors.primary }
              ]}
            >
              <View style={styles.tradeItem}>
                <Text
                  style={[
                    styles.tradeLabel,
                    { color: theme.colors.success }
                  ]}
                >
                  Posso dar:
                </Text>
                <Text
                  style={[
                    styles.tradeValue,
                    { color: theme.colors.text }
                  ]}
                >
                  {canGive.length} figurinhas
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.tradeItem}>
                <Text
                  style={[
                    styles.tradeLabel,
                    { color: theme.colors.primary }
                  ]}
                >
                  Posso receber:
                </Text>
                <Text
                  style={[
                    styles.tradeValue,
                    { color: theme.colors.text }
                  ]}
                >
                  {canReceive.length} figurinhas
                </Text>
              </View>
            </View>

            {(canGive.length > 0 || canReceive.length > 0) && (
              <Button
                title="👀 Ver Detalhes"
                onPress={() => setCompareModal(true)}
              />
            )}
          </View>
        )}

        {/* History Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Histórico de Trocas
          </Text>
          <View
            style={[
              styles.emptyState,
              { backgroundColor: theme.colors.surface }
            ]}
          >
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
              Nenhuma troca realizada ainda
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* QR Code Modal */}
      <Modal
        visible={showQRCode}
        transparent
        animationType="fade"
        onRequestClose={() => setShowQRCode(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowQRCode(false)}
        >
          <View
            style={[
              styles.qrModal,
              { backgroundColor: theme.colors.background }
            ]}
          >
            <View
              style={[
                styles.largeQR,
                { backgroundColor: theme.colors.surface }
              ]}
            >
              <Text style={styles.largeQRText}>📱 {user.id}</Text>
            </View>
            <Text style={[styles.qrModalInfo, { color: theme.colors.textSecondary }]}>
              Compartilhe este QR Code com seus amigos
            </Text>
            <Button title="Fechar" onPress={() => setShowQRCode(false)} />
          </View>
        </Pressable>
      </Modal>

      {/* Compare Modal */}
      <Modal
        visible={compareModal}
        transparent
        animationType="slide"
        onRequestClose={() => setCompareModal(false)}
      >
        <SafeAreaView
          style={[
            styles.compareModal,
            { backgroundColor: theme.colors.background }
          ]}
        >
          <Header
            title="Comparação de Coleções"
            leftElement={<Text>✕</Text>}
            onLeftPress={() => setCompareModal(false)}
          />

          <ScrollView style={styles.compareContent}>
            {/* Posso dar */}
            <View style={styles.compareSection}>
              <Text
                style={[
                  styles.compareTitle,
                  { color: theme.colors.success }
                ]}
              >
                📦 Posso Dar ({canGive.length})
              </Text>
              <View style={styles.stickerList}>
                {canGive.slice(0, 5).map(id => {
                  const sticker = STICKERS.find(s => s.id === id);
                  return (
                    <View
                      key={id}
                      style={[
                        styles.listItem,
                        { backgroundColor: theme.colors.surface }
                      ]}
                    >
                      <Text style={[styles.listNumber, { color: theme.colors.text }]}>
                        #{sticker?.number}
                      </Text>
                      <Text
                        style={[
                          styles.listName,
                          { color: theme.colors.text }
                        ]}
                      >
                        {sticker?.name}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* Posso receber */}
            <View style={styles.compareSection}>
              <Text
                style={[
                  styles.compareTitle,
                  { color: theme.colors.primary }
                ]}
              >
                🎁 Posso Receber ({canReceive.length})
              </Text>
              <View style={styles.stickerList}>
                {canReceive.slice(0, 5).map(id => {
                  const sticker = STICKERS.find(s => s.id === id);
                  return (
                    <View
                      key={id}
                      style={[
                        styles.listItem,
                        { backgroundColor: theme.colors.surface }
                      ]}
                    >
                      <Text style={[styles.listNumber, { color: theme.colors.text }]}>
                        #{sticker?.number}
                      </Text>
                      <Text
                        style={[
                          styles.listName,
                          { color: theme.colors.text }
                        ]}
                      >
                        {sticker?.name}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          <View style={styles.compareActions}>
            <Button
              title="Propor Troca"
              onPress={() => {
                setCompareModal(false);
                // Handle trade proposal
              }}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    padding: 16,
    gap: 20,
    paddingBottom: 40
  },
  section: {
    gap: 12
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700'
  },
  qrCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 12
  },
  qrPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  qrText: {
    fontSize: 60
  },
  qrInfo: {
    fontSize: 12,
    textAlign: 'center'
  },
  tradeCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  tradeItem: {
    alignItems: 'center',
    flex: 1
  },
  tradeLabel: {
    fontSize: 12,
    fontWeight: '600'
  },
  tradeValue: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 16
  },
  emptyState: {
    borderRadius: 12,
    padding: 24,
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 13
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  qrModal: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '85%'
  },
  largeQR: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },
  largeQRText: {
    fontSize: 18,
    fontWeight: '600'
  },
  qrModalInfo: {
    fontSize: 13,
    marginBottom: 20,
    textAlign: 'center'
  },
  compareModal: {
    flex: 1
  },
  compareContent: {
    flex: 1,
    padding: 16
  },
  compareSection: {
    marginBottom: 24
  },
  compareTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12
  },
  stickerList: {
    gap: 8
  },
  listItem: {
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  listNumber: {
    fontWeight: '700',
    width: 40
  },
  listName: {
    flex: 1,
    fontSize: 13
  },
  compareActions: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0'
  }
});
