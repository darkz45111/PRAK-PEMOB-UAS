import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useApp } from '../context/AppContext';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

const C = {
  primary: '#7B1E1E',
  gold: '#C9A84C',
  white: '#FFFFFF',
  bg: '#F7F4F2',
  text: '#1A1A1A',
  muted: '#6B6258',
  surface: '#FFFFFF',
};

export default function LoginScreen({ navigation }) {
  const { dispatch } = useApp();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  // ── Validation ──────────────────────────────────────────────────────────
  function validate() {
    const e = {};
    if (!username.trim()) e.username = 'Username tidak boleh kosong';
    if (!password)         e.password = 'Password tidak boleh kosong';
    else if (password.length < 6) e.password = 'Password minimal 6 karakter';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  // ── Submit ───────────────────────────────────────────────────────────────
  async function handleLogin() {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password,
          expiresInMins: 60,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        dispatch({ type: 'LOGIN', payload: data });
      } else {
        Alert.alert('Login Gagal', data.message || 'Username atau password salah.');
      }
    } catch {
      Alert.alert('Koneksi Gagal', 'Periksa koneksi internet Anda dan coba lagi.');
    } finally {
      setLoading(false);
    }
  }

  function clearErr(field) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  // ── UI ───────────────────────────────────────────────────────────────────
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header Banner */}
        <View style={styles.banner}>
          <Text style={styles.logoEmoji}>🛒</Text>
          <Text style={styles.logoTitle}>KampusMarket</Text>
          <Text style={styles.logoSub}>Marketplace Mahasiswa UIR</Text>

          <View style={styles.goldDivider} />
        </View>

        {/* Card Form */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Masuk ke Akun</Text>
          <Text style={styles.cardSub}>Selamat datang kembali!</Text>

          <CustomInput
            label="Username"
            value={username}
            onChangeText={(t) => { setUsername(t); clearErr('username'); }}
            placeholder="Masukkan username"
            error={errors.username}
            leftIcon="person-outline"
            autoCapitalize="none"
          />

          <CustomInput
            label="Password"
            value={password}
            onChangeText={(t) => { setPassword(t); clearErr('password'); }}
            placeholder="Masukkan password"
            error={errors.password}
            leftIcon="lock-closed-outline"
            secureTextEntry
          />

          <View style={styles.hintBox}>
            <Text style={styles.hintText}>
              💡 Demo: username <Text style={styles.hintBold}>emilys</Text> · password <Text style={styles.hintBold}>emilyspass</Text>
            </Text>
          </View>

          <CustomButton
            title="Masuk"
            onPress={handleLogin}
            loading={loading}
          />

          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.linkText}>
              Belum punya akun?{' '}
              <Text style={styles.linkBold}>Daftar Sekarang</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© 2025 Universitas Islam Riau</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    backgroundColor: C.bg,
  },
  banner: {
    backgroundColor: C.primary,
    alignItems: 'center',
    paddingTop: 72,
    paddingBottom: 44,
    paddingHorizontal: 24,
  },
  logoEmoji: {
    fontSize: 56,
    marginBottom: 10,
  },
  logoTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: C.white,
    letterSpacing: 1,
  },
  logoSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 4,
  },
  goldDivider: {
    marginTop: 20,
    width: 60,
    height: 3,
    borderRadius: 2,
    backgroundColor: C.gold,
  },
  card: {
    backgroundColor: C.surface,
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 18,
    padding: 24,
    elevation: 6,
    shadowColor: '#3D1A1A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: C.text,
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 13,
    color: C.muted,
    marginBottom: 24,
  },
  hintBox: {
    backgroundColor: '#FFF9EC',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: C.gold,
    padding: 10,
    marginBottom: 16,
  },
  hintText: {
    fontSize: 12,
    color: C.muted,
    lineHeight: 18,
  },
  hintBold: {
    fontWeight: '700',
    color: C.primary,
  },
  linkRow: {
    alignItems: 'center',
    marginTop: 18,
  },
  linkText: {
    fontSize: 13,
    color: C.muted,
  },
  linkBold: {
    color: C.primary,
    fontWeight: '700',
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: C.muted,
    paddingVertical: 28,
  },
});
