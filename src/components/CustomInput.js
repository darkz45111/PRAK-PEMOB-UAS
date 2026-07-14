import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const C = {
  primary: '#7B1E1E',
  text: '#1A1A1A',
  placeholder: '#9E9E9E',
  border: '#DDD3CC',
  borderFocus: '#7B1E1E',
  errorBorder: '#C0392B',
  errorText: '#C0392B',
  surface: '#FDFAF8',
  white: '#FFFFFF',
};

/**
 * CustomInput – reusable labeled text input with validation error display.
 * Props: label, value, onChangeText, placeholder, error, secureTextEntry,
 *        keyboardType, autoCapitalize, leftIcon, ...rest
 */
export default function CustomInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  leftIcon,
  ...rest
}) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View
        style={[
          styles.inputRow,
          focused && styles.focused,
          error && styles.hasError,
        ]}
      >
        {leftIcon ? (
          <Ionicons name={leftIcon} size={18} color={error ? C.errorBorder : focused ? C.primary : C.placeholder} style={styles.leftIcon} />
        ) : null}

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={C.placeholder}
          secureTextEntry={secureTextEntry && !showPass}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...rest}
        />

        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setShowPass((v) => !v)}
            style={styles.eyeBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={showPass ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={C.placeholder}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={13} color={C.errorText} />
          <Text style={styles.errorMsg}> {error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3728',
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 10,
    backgroundColor: C.surface,
    overflow: 'hidden',
  },
  focused: {
    borderColor: C.borderFocus,
    backgroundColor: C.white,
  },
  hasError: {
    borderColor: C.errorBorder,
  },
  leftIcon: {
    marginLeft: 12,
  },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: C.text,
  },
  eyeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  errorMsg: {
    color: C.errorText,
    fontSize: 12,
  },
});
