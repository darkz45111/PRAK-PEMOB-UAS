import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const C = {
  primary: '#7B1E1E',
  gold: '#C9A84C',
  white: '#FFFFFF',
};

/**
 * CustomButton – reusable pressable button.
 * Props: title, onPress, variant ('primary'|'outline'|'gold'), disabled, loading, style
 */
export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}) {
  const variantStyle = {
    primary: styles.primary,
    outline: styles.outline,
    gold: styles.gold,
  }[variant] || styles.primary;

  const textStyle = {
    primary: styles.textWhite,
    outline: styles.textPrimary,
    gold: styles.textPrimary,
  }[variant] || styles.textWhite;

  return (
    <TouchableOpacity
      style={[styles.base, variantStyle, (disabled || loading) && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.78}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? C.white : C.primary}
          size="small"
        />
      ) : (
        <Text style={[styles.label, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  primary: {
    backgroundColor: C.primary,
    elevation: 3,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: C.primary,
  },
  gold: {
    backgroundColor: C.gold,
    elevation: 2,
  },
  disabled: {
    opacity: 0.55,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  textWhite: { color: C.white },
  textPrimary: { color: C.primary },
});
