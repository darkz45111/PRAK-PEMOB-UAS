import React from 'react';
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from 'react-native';

const C = {
  primary: '#7B1E1E',
  gold: '#C9A84C',
  white: '#FFFFFF',
  surface: '#F7F4F2',
  border: '#DDD3CC',
  muted: '#6B6258',
};

function formatLabel(slug) {
  if (slug === 'all') return '🏪 Semua';
  return slug.replace(/-/g, ' ');
}

/**
 * CategoryFilter – horizontal scrollable category chips.
 * Props: categories (string[] of slugs, first = 'all'), selected, onSelect
 */
export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {categories.map((cat) => {
          const active = cat === selected;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => onSelect(cat)}
              activeOpacity={0.75}
            >
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {formatLabel(cat)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingVertical: 8,
  },
  scroll: {
    paddingHorizontal: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },
  chipActive: {
    backgroundColor: C.primary,
    borderColor: C.primary,
  },
  chipLabel: {
    fontSize: 12,
    color: C.muted,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  chipLabelActive: {
    color: C.white,
  },
});
