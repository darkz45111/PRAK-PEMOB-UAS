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
import { Ionicons } from '@expo/vector-icons';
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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const [name,            setName]            = useState('');
  const [username,        setUsername]        = useState('');
  const [email,           setEmail]           = useState('');
  const [password,        setPassword]        = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors,          setErrors]          = useState({});
  const [loading,         setLoading]         = useState(false);

  function validate() {
    const e = {};
    if (!name.trim() || name.trim().length < 2)
      e.name = 'Nama minimal 2 karakter';

    if (!username.trim() || username.trim().length < 3)
      e.username = 'Username minimal 3 karakter';
    else if (/\s/.test(username))
      e.username = 'Username tidak boleh mengandung spasi';

    if (!email.trim())
      e.email = 'Email tidak boleh kosong';
    else if (!EMAIL_RE.test(email.trim()))
      e.email = 'Format email tidak valid (contoh: nama@email.com)';

    if (!password)
      e.password = 'Password tidak boleh kosong';
    else if (password.length < 8)
      e.password = 'Password minimal 8 karakter';

    if (!confirmPassword)
      e.confirmPassword = 'Konfirmasi password diperlukan';
    else if (password !== confirmPassword)
      e.confirmPassword = 'Password tidak cocok';

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleRegister() {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Pendaftaran Berhasil! 🎉',
        `Selamat ${name.trim()}!\n\nAkun dengan username "@${username.trim()}" telah dibuat.\n\nSilakan login menggunakan akun demo:\nUsername: emilys\nPassword: emilyspass`,
        [{ text: 'Login Sekarang', onPress: () => navigation.navigate('Login') }]
      );
    }, 1200);
  }

  function clearErr(field) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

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
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={C.white} />
            <Text style={styles.backLabel}>  Kembali</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Buat Akun Baru</Text>
          <Text style={styles.headerSub}>Bergabung dengan KampusMarket</Text>
          <View style={styles.goldLine} />
        </View>

        <View style={styles.card}>
          <CustomInput
            label="Nama Lengkap"
            value={name}
            onChangeText={(t) => { setName(t); clearErr('name'); }}
            placeholder="Masukkan nama lengkap"
            error={errors.name}
            leftIcon="person-outline"
          />

          <CustomInput
            label="Username"
            value={username}
            onChangeText={(t) => { setUsername(t.toLowerCase()); clearErr('username'); }}
            placeholder="Contoh: dzaky123"
            error={errors.username}
            leftIcon="at-outline"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <CustomInput
            label="Email"
            value={email}
            onChangeText={(t) => { setEmail(t); clearErr('email'); }}
            placeholder="contoh@email.com"
            error={errors.email}
            leftIcon="mail-outline"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomInput
            label="Password"
            value={password}
            onChangeText={(t) => { setPassword(t); clearErr('password'); }}
            placeholder="Minimal 8 karakter"
            error={errors.password}
            leftIcon="lock-closed-outline"
            secureTextEntry
          />

          <CustomInput
            label="Konfirmasi Password"
            value={confirmPassword}
            onChangeText={(t) => { setConfirmPassword(t); clearErr('confirmPassword'); }}
            placeholder="Ulangi password"
            error={errors.confirmPassword}
            leftIcon="lock-open-outline"
            secureTextEntry
          />

          {password.length > 0 && (
            <View style={styles.strengthWrap}>
              {[4, 6, 8, 12].map((len, i) => (
                <View
                  key={i}
                  style={[
                    styles.strengthBar,
                    password.length >= len && styles.strengthFilled,
                    i === 3 && password.length >= len && styles.strengthStrong,
                  ]}
                />
              ))}
              <Text style={styles.strengthLabel}>
                {password.length < 6 ? 'Terlalu pendek' : password.length < 8 ? 'Cukup' : password.length < 12 ? 'Kuat' : 'Sangat kuat'}
              </Text>
            </View>
          )}

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              💡 Akun demo untuk login:{'\n'}
              Username: <Text style={styles.infoBold}>emilys</Text>  ·  Password: <Text style={styles.infoBold}>emilyspass</Text>
            </Text>
          </View>

          <CustomButton
            title="Daftar Sekarang"
            onPress={handleRegister}
            loading={loading}
            style={{ marginTop: 8 }}
          />

          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.linkText}>
              Sudah punya akun? <Text style={styles.linkBold}>Masuk</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© 2025 Universitas Islam Riau</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, backgroundColor: C.bg },
  header: {
    backgroundColor: C.primary,
    paddingTop: 60,
    paddingBottom: 44,
    paddingHorizontal: 24,
  },
  backBtn:     { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backLabel:   { color: 'rgba(255,255,255,0.85)', fontSize: 15 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: C.white },
  headerSub:   { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  goldLine:    { marginTop: 16, width: 50, height: 3, borderRadius: 2, backgroundColor: C.gold },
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
  strengthWrap:   { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 16, marginTop: -8 },
  strengthBar:    { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#E0D6D0' },
  strengthFilled: { backgroundColor: C.gold },
  strengthStrong: { backgroundColor: '#2E7D32' },
  strengthLabel:  { fontSize: 11, color: C.muted, minWidth: 80, textAlign: 'right' },
  infoBox: {
    backgroundColor: '#FFF9EC',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: C.gold,
    padding: 10,
    marginBottom: 16,
  },
  infoText: { fontSize: 12, color: C.muted, lineHeight: 18 },
  infoBold: { fontWeight: '700', color: C.primary },
  linkRow:  { alignItems: 'center', marginTop: 18 },
  linkText: { fontSize: 13, color: C.muted },
  linkBold: { color: C.primary, fontWeight: '700' },
  footer:   { textAlign: 'center', fontSize: 11, color: C.muted, paddingVertical: 28 },
});