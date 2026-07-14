import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import ProductCard, { CARD_WIDTH } from '../components/ProductCard';

const C = {
  primary: '#7B1E1E',
  gold: '#C9A84C',
  white: '#FFFFFF',
  bg: '#F7F4F2',
  text: '#1A1A1A',
  muted: '#6B6258',
  border: '#EDE8E4',
};

export default function WishlistScreen() {
  const { state, dispatch } = useApp();
  const navigation = useNavigation();
  const wishlist = state.wishlist;

  function goToDetail(product) {
    navigation.navigate('HomeTab', {
      screen: 'ProductDetail',
      params: { product },
    });
  }

  function clearAll() {
    Alert.alert('Hapus Semua', 'Hapus semua produk dari wishlist?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus Semua',
        style: 'destructive',
        onPress: () => dispatch({ type: 'CLEAR_WISHLIST' }),
      },
    ]);
  }

  function renderItem({ item }) {
    return (
      <ProductCard
        product={item}
        onPress={() => goToDetail(item)}
      />
    );
  }

  function renderEmpty() {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>💔</Text>
        <Text style={styles.emptyTitle}>Wishlist Kosong</Text>
        <Text style={styles.emptyMsg}>
          Tekan ikon ❤️ di produk manapun untuk menyimpannya di sini.
        </Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => navigation.navigate('HomeTab')}
        >
          <Text style={styles.shopBtnTxt}>Mulai Belanja</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {wishlist.length > 0 && (
        <View style={styles.topBar}>
          <Text style={styles.topCount}>{wishlist.length} item tersimpan</Text>
          <TouchableOpacity onPress={clearAll}>
            <Text style={styles.clearTxt}>Hapus Semua</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={wishlist}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={[styles.listContent, wishlist.length === 0 && { flex: 1 }]}
        columnWrapperStyle={wishlist.length > 0 ? styles.row : undefined}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: C.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  topCount: {
    fontSize: 13,
    color: C.muted,
    fontWeight: '500',
  },
  clearTxt: {
    fontSize: 13,
    color: C.primary,
    fontWeight: '700',
  },
  listContent: {
    padding: 8,
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyIcon: {
    fontSize: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: C.text,
  },
  emptyMsg: {
    fontSize: 14,
    color: C.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
  shopBtn: {
    marginTop: 8,
    backgroundColor: C.primary,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 24,
  },
  shopBtnTxt: {
    color: C.white,
    fontWeight: '700',
    fontSize: 15,
  },
});
