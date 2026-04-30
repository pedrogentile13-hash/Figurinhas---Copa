import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Text,
  Switch,
  Pressable,
  Alert
} from 'react-native';
import { useTheme, useThemeStore_ } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { useCollection } from '@/hooks/useCollection';
import { storageService } from '@/services/storage';
import { Header } from '@/components/Header';
import { Button } from '@/components/Button';

export function SettingsScreen() {
  const theme = useTheme();
  const { theme: currentTheme, setTheme } = useThemeStore_();
  const { user, signOut } = useAuth();
  const { resetCollection, collection } = useCollection();

  const handleResetCollection = () => {
    Alert.alert(
      'Resetar Coleção',
      'Tem certeza? Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', onPress: () => {}, style: 'cancel' },
        {
          text: 'Resetar',
          onPress: async () => {
            await resetCollection();
            Alert.alert('Sucesso', 'Sua coleção foi resetada');
          },
          style: 'destructive'
        }
      ]
    );
  };

  const handleClearAllData = () => {
    Alert.alert(
      'Limpar Todos os Dados',
      'Isso vai deletar todos os seus dados localmente. Tem certeza?',
      [
        { text: 'Cancelar', onPress: () => {}, style: 'cancel' },
        {
          text: 'Limpar',
          onPress: async () => {
            await storageService.clearAll();
            await signOut();
            Alert.alert('Sucesso', 'Todos os dados foram removidos');
          },
          style: 'destructive'
        }
      ]
    );
  };

  const handleExportData = async () => {
    if (!collection) return;

    const exportData = {
      user: {
        id: user?.id,
        email: user?.email
      },
      collection: collection,
      exportedAt: new Date().toISOString()
    };

    // In a real app, this would be shared or saved
    console.log('Export data:', exportData);
    Alert.alert('Sucesso', 'Dados preparados para exportação');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Configurações" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* User Info */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Conta
          </Text>
          <View
            style={[
              styles.userCard,
              { backgroundColor: theme.colors.surface }
            ]}
          >
            <View>
              <Text style={[styles.userName, { color: theme.colors.text }]}>
                {user?.displayName || 'Usuário Anônimo'}
              </Text>
              <Text
                style={[
                  styles.userEmail,
                  { color: theme.colors.textSecondary }
                ]}
              >
                {user?.email}
              </Text>
            </View>
          </View>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Aparência
          </Text>
          <SettingRow
            label="Tema Escuro"
            icon="🌙"
            rightElement={
              <Switch
                value={currentTheme === 'dark'}
                onValueChange={(value) =>
                  setTheme(value ? 'dark' : 'light')
                }
              />
            }
          />
        </View>

        {/* Collection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Coleção
          </Text>
          <SettingRow
            label="Total de Figurinhas"
            icon="📚"
            value={collection ? Object.keys(collection.stickers).length.toString() : '0'}
          />
          <SettingRow
            label="Completação"
            icon="📊"
            value={collection ? `${((Object.keys(collection.stickers).length / 980) * 100).toFixed(1)}%` : '0%'}
          />
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Gerenciar Dados
          </Text>
          <Button
            title="📥 Exportar Dados"
            onPress={handleExportData}
            variant="secondary"
          />
          <Button
            title="🔄 Resetar Coleção"
            onPress={handleResetCollection}
            variant="secondary"
          />
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Sobre
          </Text>
          <SettingRow
            label="Versão"
            icon="ℹ️"
            value="1.0.0"
          />
          <SettingRow
            label="Total de Figurinhas"
            icon="🏆"
            value="980"
          />
        </View>

        {/* Danger Zone */}
        <View style={[styles.section, { marginBottom: 40 }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.error }]}>
            Zona de Perigo
          </Text>
          <Button
            title="❌ Sair"
            onPress={() => signOut()}
            variant="danger"
          />
          <Button
            title="🗑️ Limpar Todos os Dados"
            onPress={handleClearAllData}
            variant="danger"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow({
  label,
  icon,
  value,
  rightElement
}: {
  label: string;
  icon: string;
  value?: string;
  rightElement?: React.ReactNode;
}) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.settingRow,
        { backgroundColor: theme.colors.surface }
      ]}
    >
      <View style={styles.settingContent}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingText}>
          <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
            {label}
          </Text>
        </View>
      </View>
      {rightElement || (
        <Text style={[styles.settingValue, { color: theme.colors.textSecondary }]}>
          {value}
        </Text>
      )}
    </View>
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
    fontWeight: '700',
    marginBottom: 8
  },
  userCard: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  userName: {
    fontSize: 16,
    fontWeight: '700'
  },
  userEmail: {
    fontSize: 12,
    marginTop: 4
  },
  settingRow: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1
  },
  settingIcon: {
    fontSize: 20
  },
  settingText: {
    flex: 1
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600'
  },
  settingValue: {
    fontSize: 13
  }
});
