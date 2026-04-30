import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface HeaderProps {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  onLeftPress?: () => void;
  leftElement?: React.ReactNode;
}

export function Header({
  title,
  subtitle,
  rightElement,
  leftElement,
  onLeftPress
}: HeaderProps) {
  const theme = useTheme();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.colors.background }
      ]}
    >
      <View
        style={[
          styles.content,
          { borderBottomColor: theme.colors.border }
        ]}
      >
        <View style={styles.leftContainer}>
          {leftElement ? (
            <TouchableOpacity onPress={onLeftPress} activeOpacity={0.7}>
              {leftElement}
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.centerContainer}>
          <Text
            style={[
              styles.title,
              { color: theme.colors.text }
            ]}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                { color: theme.colors.textSecondary }
              ]}
            >
              {subtitle}
            </Text>
          )}
        </View>

        <View style={styles.rightContainer}>
          {rightElement}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12
  },
  leftContainer: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  title: {
    fontSize: 18,
    fontWeight: '700'
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2
  },
  rightContainer: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'flex-end'
  }
});
