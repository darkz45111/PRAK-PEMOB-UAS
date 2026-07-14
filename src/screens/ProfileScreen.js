import React, { useState } from 'react';
import {
  View, Text, ScrollView, FlatList,
  TouchableOpacity, Alert, Modal, Image, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const C = {
  primary: '#7B1E1E', gold: '#C9A84C', white: '#FFFFFF',
  bg: '#F7F4F2', surface: '#FFFFFF', text: '#1A1A1A',
  muted: '#6B6258', border: '#EDE8E4',
};

function Divider() {
  return <View style={styles.divider} />;
}

function MenuItem({ icon, label, value, onPress, danger = false }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.menuIconWrap, { backgroundColor: danger ? '#FFEBEE' : '#F4ECE8' }]}>
        <Ionicons name={icon} size={19} color={danger ? '#C0392B' : C.primary} />
      </View>
      <Text style={[styles.menuLabel, danger && { color: '#C0392B' }]}>{label}</Text>
      <View style={{ flex: 1 }} />
      {value ? <Text style={styles.menuValue}>{value}</Text> : null}
      <Ionicons name="chevron-forward" size={16} color={C.muted} />
    </TouchableOpacity>
  );
}

function PurchaseModal({ visible, purchases, onClose }) {
  const statusColor = (s) =>
    s === 'Selesai' ? '#2E7D32' : s === 'Dikirim' ? '#1565C0' : '#E65100';

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Riwayat Pembelian</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={C.white} />
          </TouchableOpacity>
        </View>
        {purchases.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>🛍️</Text>
            <Text style={styles.emptyTitle}>Belum ada pembelian</Text>
            <Text style={styles.emptyMsg}>Produk yang kamu beli akan muncul di sini</Text>
          </View>
        ) : (
          <FlatList
            data={purchases}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ padding: 16 }}
            renderItem={({ item }) => (
              <View style={styles.purchaseCard}>
                <Image source={{ uri: item.product.thumbnail }} style={styles.purchaseImg} resizeMode="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.purchaseTitle} numberOfLines={2}>{item.product.title}</Text>
                  <Text style={styles.purchasePrice}>
                    ${(item.product.price * (1 - (item.product.discountPercentage || 0) / 100)).toFixed(2)}
                  </Text>
                  <Text style={styles.purchaseDate}>
                    {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusColor(item.status) + '20' }]}>
                    <Text style={[styles.statusTxt, { color: statusColor(item.status) }]}>{item.status}</Text>
                  </View>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </Modal>
  );
}

export default function ProfileScreen() {
  const { state, dispatch } = useApp();
  const user = state.user;
  const [showPurchases, setShowPurchases] = useState(false);

  const displayName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.username || 'Pengguna';

  const initials = displayName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  function handleLogout() {
    Alert.alert('Keluar Akun', 'Yakin ingin keluar dari akun ini?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: () => dispatch({ type: 'LOGOUT' }) },
    ]);
  }

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarTxt}>{initials}</Text>
          </View>
          <Text style={styles.displayName}>{displayName}</Text>
          {user?.email ? <Text style={styles.email}>{user.email}</Text> : null}
          {user?.phone ? <Text style={styles.phone}>📱 {user.phone}</Text> : null}
          <View style={styles.pillRow}>
            {user?.gender ? (
              <View style={styles.pill}>
                <Text style={styles.pillTxt}>{user.gender === 'female' ? '👩 Mahasiswi' : '👨 Mahasiswa'}</Text>
              </View>
            ) : null}
            {user?.role ? (
              <View style={[styles.pill, { backgroundColor: C.gold }]}>
                <Text style={[styles.pillTxt, { color: C.primary, fontWeight: '800' }]}>{user.role.toUpperCase()}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Stats */}
        <View style={styles.stats}>
          {[
            { label: 'Pembelian', value: (state.purchases?.length || 0).toString() },
            { label: 'Wishlist',  value: state.wishlist.length.toString() },
            { label: 'Kota',      value: user?.address?.city || '-' },
          ].map(({ label, value }, i, arr) => (
            <React.Fragment key={label}>
              <View style={styles.statItem}>
                <Text style={styles.statValue} numberOfLines={1}>{value}</Text>
                <Text style={styles.statLabel}>{label}</Text>
              </View>
              {i < arr.length - 1 && <View style={styles.statDiv} />}
            </React.Fragment>
          ))}
        </View>

        {/* Info Akun */}
        <Text style={styles.sectionLabel}>INFO AKUN</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nama</Text>
            <Text style={styles.infoValue}>{displayName}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Username</Text>
            <Text style={styles.infoValue}>@{user?.username || '-'}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user?.email || '-'}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Telepon</Text>
            <Text style={styles.infoValue}>{user?.phone || '-'}</Text>
          </View>
          <Divider />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Kota</Text>
            <Text style={styles.infoValue}>{user?.address?.city || '-'}</Text>
          </View>
        </View>

        {/* Transaksi */}
        <Text style={styles.sectionLabel}>TRANSAKSI</Text>
        <View style={styles.card}>
          <MenuItem
            icon="bag-handle-outline"
            label="Riwayat Pembelian"
            value={state.purchases?.length > 0 ? `${state.purchases.length} pesanan` : undefined}
            onPress={() => setShowPurchases(true)}
          />
        </View>

        {/* Lainnya */}
        <Text style={styles.sectionLabel}>LAINNYA</Text>
        <View style={styles.card}>
          <MenuItem
            icon="help-circle-outline"
            label="Bantuan & FAQ"
            onPress={() => Alert.alert('Bantuan', 'Hubungi kami:\nkampusmarket@uir.ac.id\n\nJam operasional:\nSenin–Jumat, 08.00–17.00 WIB')}
          />
          <Divider />
          <MenuItem
            icon="information-circle-outline"
            label="Tentang Aplikasi"
            onPress={() => Alert.alert('KampusMarket v1.0', 'Dibuat untuk UAS Praktikum Pemrograman Mobile\nProgram Studi Teknik Informatika\nUniversitas Islam Riau © 2025')}
          />
          <Divider />
          <MenuItem icon="log-out-outline" label="Keluar" onPress={handleLogout} danger />
        </View>

        <Text style={styles.footer}>KampusMarket v1.0.0 · © 2025 UIR</Text>
      </ScrollView>

      <PurchaseModal
        visible={showPurchases}
        purchases={state.purchases || []}
        onClose={() => setShowPurchases(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  scroll: { paddingBottom: 40 },
  header: { backgroundColor: C.primary, alignItems: 'center', paddingTop: 48, paddingBottom: 56, paddingHorizontal: 24 },
  avatarWrap: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 3, borderColor: C.gold, alignItems: 'center', justifyContent: 'center', marginBottom: 14, elevation: 4 },
  avatarTxt: { fontSize: 32, fontWeight: '800', color: C.white, letterSpacing: 1 },
  displayName: { fontSize: 22, fontWeight: '800', color: C.white, textTransform: 'capitalize', marginBottom: 4, textAlign: 'center' },
  email: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  phone: { fontSize: 12, color: 'rgba(255,255,255,0.65)', marginBottom: 14 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 4 },
  pill: { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  pillTxt: { fontSize: 12, color: C.white, fontWeight: '600' },
  stats: { flexDirection: 'row', backgroundColor: C.surface, marginHorizontal: 20, marginTop: -28, borderRadius: 16, paddingVertical: 18, elevation: 6 },
  statItem: { flex: 1, alignItems: 'center', paddingHorizontal: 4 },
  statDiv: { width: 1, backgroundColor: C.border },
  statValue: { fontSize: 16, fontWeight: '800', color: C.primary, textTransform: 'capitalize' },
  statLabel: { fontSize: 11, color: C.muted, marginTop: 3 },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: C.muted, letterSpacing: 0.8, marginTop: 24, marginBottom: 8, marginLeft: 20 },
  card: { backgroundColor: C.surface, marginHorizontal: 20, borderRadius: 14, overflow: 'hidden', elevation: 2 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  infoLabel: { fontSize: 13, color: C.muted },
  infoValue: { fontSize: 13, fontWeight: '600', color: C.text, maxWidth: '60%', textAlign: 'right' },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  menuIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontSize: 14, fontWeight: '600', color: C.text },
  menuValue: { fontSize: 12, color: C.muted, marginRight: 4 },
  divider: { height: 1, backgroundColor: C.border, marginLeft: 16 },
  footer: { textAlign: 'center', fontSize: 11, color: C.muted, marginTop: 28 },
  modalContainer: { flex: 1, backgroundColor: C.bg },
  modalHeader: { backgroundColor: C.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: C.white },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyIcon: { fontSize: 56 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: C.text },
  emptyMsg: { fontSize: 13, color: C.muted, textAlign: 'center' },
  purchaseCard: { flexDirection: 'row', backgroundColor: C.surface, borderRadius: 12, padding: 12, marginBottom: 12, gap: 12, elevation: 2 },
  purchaseImg: { width: 70, height: 70, borderRadius: 8 },
  purchaseTitle: { fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 4 },
  purchasePrice: { fontSize: 15, fontWeight: '800', color: C.primary, marginBottom: 2 },
  purchaseDate: { fontSize: 11, color: C.muted, marginBottom: 6 },
  statusBadge: { alignSelf: 'flex-start', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  statusTxt: { fontSize: 11, fontWeight: '700' },
});