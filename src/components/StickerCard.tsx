import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface StickerCardProps {
  number: number;
  name: string;
  rarity: 'normal' | 'rara' | 'brilhante';
  isHave: boolean;
  duplicates: number;
  hasBrilliant: boolean;
  onPress: () => void;
}

export function StickerCard({
  number,
  name,
  rarity,
  isHave,
  duplicates,
  hasBrilliant,
  onPress
}: StickerCardProps) {
  const theme = useTheme();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true
      })
    ]).start();
    onPress();
  };

  const getRarityColor = () => {
    switch (rarity) {
      case 'rara':
        return '#FF6B6B';
      case 'brilhante':
        return theme.colors.gold;
      default:
        return theme.colors.primary;
    }
  };

  const getRarityLabel = () => {
    switch (rarity) {
      case 'rara':
        return '🔴 Rara';
      case 'brilhante':
        return '✨ Brilhante';
      default:
        return 'Normal';
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
      <Animated.View
        style={[
          styles.container,
          {
            transform: [{ scale: scaleAnim }],
            backgroundColor: isHave
              ? 'rgba(0, 122, 255, 0.1)'
              : theme.colors.surface,
            borderColor: isHave ? theme.colors.primary : theme.colors.border
          }
        ]}
      >
        {/* Number Badge */}
        <View
          style={[
            styles.numberBadge,
            { backgroundColor: getRarityColor() }
          ]}
        >
          <Text style={styles.numberText}>{number}</Text>
        </View>

        {/* Sticker Image Placeholder */}
        <View
          style={[
            styles.imageContainer,
            {
              backgroundColor: isHave
                ? getRarityColor()
                : theme.colors.border,
              opacity: isHave ? 1 : 0.3
            }
          ]}
        >
          <Text style={styles.placeholderText}>
            {hasBrilliant && isHave ? '✨' : ''}
          </Text>
        </View>

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text
            style={[
              styles.name,
              {
                color: isHave ? theme.colors.text : theme.colors.textSecondary,
                opacity: isHave ? 1 : 0.6
              }
            ]}
            numberOfLines={2}
          >
            {name}
          </Text>

          <Text
            style={[
              styles.rarity,
              { color: getRarityColor(), fontSize: 11 }
            ]}
          >
            {getRarityLabel()}
          </Text>
        </View>

        {/* Duplicate Badge */}
        {isHave && duplicates > 0 && (
          <View
            style={[
              styles.duplicateBadge,
              { backgroundColor: theme.colors.success }
            ]}
          >
            <Text style={styles.duplicateText}>+{duplicates}</Text>
          </View>
        )}

        {/* Missing Indicator */}
        {!isHave && (
          <View style={styles.missingOverlay}>
            <Text style={styles.missingText}>?</Text>
          </View>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 8,
    borderWidth: 2,
    aspectRatio: 3 / 4,
    justifyContent: 'space-between'
  },
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end'
  },
  numberText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14
  },
  imageContainer: {
    height: 80,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  placeholderText: {
    fontSize: 40
  },
  infoContainer: {
    gap: 4
  },
  name: {
    fontSize: 12,
    fontWeight: '600'
  },
  rarity: {
    fontSize: 10,
    fontWeight: '500'
  },
  duplicateBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start'
  },
  duplicateText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700'
  },
  missingOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)'
  },
  missingText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700'
  }
});
