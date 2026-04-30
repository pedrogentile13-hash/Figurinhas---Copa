import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Text,
  Image
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { useCollection } from '@/hooks/useCollection';
import { Button } from '@/components/Button';

export function LoginScreen() {
  const theme = useTheme();
  const { signInAnonymously, signInWithGoogle, isLoading } = useAuth();
  const { initializeCollection } = useCollection();

  const handleAnonymousSignIn = async () => {
    try {
      await signInAnonymously();
      // Initialize collection after sign in
      const auth = useAuth();
      if (auth.user) {
        await initializeCollection(auth.user.id);
      }
    } catch (error) {
      console.error('Error signing in anonymously:', error);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.colors.background }
      ]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>⚽</Text>
          <Text
            style={[
              styles.appName,
              { color: theme.colors.text }
            ]}
          >
            Figurinhas Copa 2026
          </Text>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text
            style={[
              styles.heroTitle,
              { color: theme.colors.text }
            ]}
          >
            Colecione e Troque Figurinhas da Copa do Mundo 2026
          </Text>
          <Text
            style={[
              styles.heroDescription,
              { color: theme.colors.textSecondary }
            ]}
          >
            Complete seu álbum digital com figurinhas especiais, raras e brilhantes. Troque
            com amigos usando QR Codes!
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <FeatureItem
            icon="📚"
            title="980 Figurinhas"
            description="Colecione todas as figurinhas organizadas por categorias"
          />
          <FeatureItem
            icon="📊"
            title="Estatísticas"
            description="Acompanhe seu progresso em detalhes com gráficos"
          />
          <FeatureItem
            icon="🔄"
            title="Sistema de Trocas"
            description="Escaneie QR Codes e troque figurinhas com amigos"
          />
          <FeatureItem
            icon="✨"
            title="Figurinhas Especiais"
            description="Raras, brilhantes e edições limitadas"
          />
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <Button
            title="🚀 Começar Agora (Anônimo)"
            onPress={handleAnonymousSignIn}
            loading={isLoading}
            size="large"
          />
          <Button
            title="🔐 Entrar com Google"
            onPress={signInWithGoogle}
            variant="secondary"
            loading={isLoading}
            size="large"
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text
            style={[
              styles.footerText,
              { color: theme.colors.textSecondary }
            ]}
          >
            Seus dados são salvos localmente no seu dispositivo.
            Compartilhe seu QR Code para fazer trocas com amigos.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function FeatureItem({
  icon,
  title,
  description
}: {
  icon: string;
  title: string;
  description: string;
}) {
  const theme = useTheme();

  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <View style={styles.featureContent}>
        <Text style={[styles.featureTitle, { color: theme.colors.text }]}>
          {title}
        </Text>
        <Text
          style={[
            styles.featureDescription,
            { color: theme.colors.textSecondary }
          ]}
        >
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 32,
    gap: 32,
    justifyContent: 'space-between'
  },
  logoContainer: {
    alignItems: 'center',
    gap: 12,
    marginTop: 20
  },
  logo: {
    fontSize: 64
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center'
  },
  heroSection: {
    gap: 12
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 32
  },
  heroDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20
  },
  featuresSection: {
    gap: 16
  },
  featureItem: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start'
  },
  featureIcon: {
    fontSize: 28,
    minWidth: 40
  },
  featureContent: {
    flex: 1,
    gap: 4
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600'
  },
  featureDescription: {
    fontSize: 12,
    lineHeight: 16
  },
  ctaSection: {
    gap: 12
  },
  footer: {
    alignItems: 'center'
  },
  footerText: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16
  }
});
