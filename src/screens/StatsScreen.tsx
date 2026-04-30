import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Text
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { useCollection } from '@/hooks/useCollection';
import { Header } from '@/components/Header';
import { StatCard } from '@/components/StatCard';
import { ProgressBar } from '@/components/ProgressBar';
import { STICKER_CATEGORIES } from '@/data/stickers';

export function StatsScreen() {
  const theme = useTheme();
  const { statistics } = useCollection();

  if (!statistics) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Header title="Carregando..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Header title="Estatísticas" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Progress Overview */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Progresso Geral
          </Text>
          <ProgressBar
            progress={statistics.completionPercentage}
            label={`${statistics.have}/${statistics.total} figurinhas`}
          />
        </View>

        {/* Main Stats */}
        <View style={styles.statsGrid}>
          <StatCard
            label="Total de Figurinhas"
            value={statistics.total}
            icon="📚"
            color={theme.colors.primary}
          />
          <StatCard
            label="Tenho"
            value={statistics.have}
            icon="✓"
            color={theme.colors.success}
          />
          <StatCard
            label="Faltam"
            value={statistics.missing}
            icon="?"
            color={theme.colors.warning}
          />
          <StatCard
            label="Repetidas"
            value={statistics.duplicates}
            icon="📦"
            color={theme.colors.primary}
          />
          <StatCard
            label="Brilhantes"
            value={statistics.brilliant}
            icon="✨"
            color={theme.colors.gold}
          />
          <StatCard
            label="Conclusão"
            value={`${statistics.completionPercentage.toFixed(1)}%`}
            icon="🎯"
            color={statistics.completionPercentage === 100 ? theme.colors.success : theme.colors.primary}
          />
        </View>

        {/* By Category */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Por Categoria
          </Text>

          {(Object.keys(STICKER_CATEGORIES) as (keyof typeof STICKER_CATEGORIES)[]).map(
            (category) => {
              const cat = statistics.byCategory[category];
              return (
                <View key={category} style={styles.categoryItem}>
                  <View style={styles.categoryHeader}>
                    <Text style={[styles.categoryName, { color: theme.colors.text }]}>
                      {STICKER_CATEGORIES[category].icon}{' '}
                      {STICKER_CATEGORIES[category].name}
                    </Text>
                    <Text
                      style={[
                        styles.categoryStats,
                        { color: theme.colors.textSecondary }
                      ]}
                    >
                      {cat.have}/{cat.total}
                    </Text>
                  </View>
                  <ProgressBar
                    progress={cat.percentage}
                    showPercentage={false}
                    height={6}
                  />
                </View>
              );
            }
          )}
        </View>

        {/* Insights */}
        <View style={[styles.section, { marginBottom: 40 }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Insights
          </Text>

          <View
            style={[
              styles.insightCard,
              { backgroundColor: theme.colors.surface }
            ]}
          >
            {statistics.have === statistics.total ? (
              <>
                <Text style={[styles.insightTitle, { color: theme.colors.success }]}>
                  🎉 Parabéns!
                </Text>
                <Text
                  style={[
                    styles.insightText,
                    { color: theme.colors.text }
                  ]}
                >
                  Você completou toda a coleção! Compartilhe seu QR Code com amigos
                  para fazer trocas.
                </Text>
              </>
            ) : (
              <>
                <Text
                  style={[
                    styles.insightTitle,
                    {
                      color:
                        statistics.completionPercentage >= 50
                          ? theme.colors.success
                          : theme.colors.warning
                    }
                  ]}
                >
                  📊 Status da Coleção
                </Text>
                <Text
                  style={[
                    styles.insightText,
                    { color: theme.colors.text }
                  ]}
                >
                  Faltam {statistics.missing} figurinhas para completar sua coleção.
                  Você está {statistics.completionPercentage.toFixed(1)}% pronto!
                </Text>
              </>
            )}
          </View>

          {statistics.duplicates > 0 && (
            <View
              style={[
                styles.insightCard,
                { backgroundColor: theme.colors.surface }
              ]}
            >
              <Text style={[styles.insightTitle, { color: theme.colors.primary }]}>
                📦 Trocas Disponíveis
              </Text>
              <Text
                style={[
                  styles.insightText,
                  { color: theme.colors.text }
                ]}
              >
                Você tem {statistics.duplicates} figurinhas repetidas! Escaneie um QR
                Code de amigo para ver possíveis trocas.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    padding: 16,
    gap: 24
  },
  section: {
    gap: 12
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8
  },
  statsGrid: {
    gap: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  categoryItem: {
    marginBottom: 16,
    gap: 8
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600'
  },
  categoryStats: {
    fontSize: 12
  },
  insightCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8
  },
  insightText: {
    fontSize: 13,
    lineHeight: 20
  }
});
