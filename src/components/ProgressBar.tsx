import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  showPercentage?: boolean;
  height?: number;
  color?: string;
}

export function ProgressBar({
  progress,
  label,
  showPercentage = true,
  height = 8,
  color
}: ProgressBarProps) {
  const theme = useTheme();
  const animatedWidth = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: Math.min(progress, 100),
      duration: 800,
      useNativeDriver: false
    }).start();
  }, [progress, animatedWidth]);

  const getColor = () => {
    if (color) return color;
    if (progress >= 100) return theme.colors.success;
    if (progress >= 75) return theme.colors.gold;
    if (progress >= 50) return theme.colors.primary;
    return theme.colors.warning;
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.colors.text }]}>
          {label}
        </Text>
      )}
      <View
        style={[
          styles.track,
          {
            backgroundColor: theme.colors.surface,
            height
          }
        ]}
      >
        <Animated.View
          style={[
            styles.fill,
            {
              backgroundColor: getColor(),
              height,
              width: animatedWidth.interpolate({
                inputRange: [0, 100],
                outputRange: ['0%', '100%']
              })
            }
          ]}
        />
      </View>
      {showPercentage && (
        <Text style={[styles.percentage, { color: theme.colors.textSecondary }]}>
          {progress.toFixed(1)}%
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6
  },
  label: {
    fontSize: 12,
    fontWeight: '600'
  },
  track: {
    borderRadius: 4,
    overflow: 'hidden'
  },
  fill: {
    borderRadius: 4
  },
  percentage: {
    fontSize: 11,
    textAlign: 'right'
  }
});
