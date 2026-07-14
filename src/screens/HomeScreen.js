import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Text,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import ProductCard, { CARD_WIDTH } from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import LoadingState from '../components/LoadingState';

const C = {
  primary: '#7B1E1E',
  white: '#FFFFFF',
  bg: '#F7F4F2',
  text: '#1A1A1A',
  muted: '#6B6258',
};

const API = 'https://dummyjson.com';

export default function HomeScreen({ navigation }) {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState(['all']);
  const [selected,   setSelected]   = useState('all');
  const [query,      setQuery]      = useState('');
  const [loading,    setLoading]    = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error,      setError]      = useState(null);

  // ── Fetch ─────────────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    try {
      setError(null);
      const [prodRes, catRes] = await Promise.all([
        fetch(`${API}/products?limit=100&skip=0`),
        fetch(`${API}/products/categories`),
      ]);
      if (!prodRes.ok) throw new Error('Gagal memuat produk dari server');
      if (!catRes.ok) throw new Error('Gagal memuat kategori');

      const prodData = await prodRes.json();
      const catData  = await catRes.json();

      setProducts(prodData.products || []);

      // catData can be array of strings OR objects { slug, name, url }
      const slugs = catData.map((c) => (typeof c === 'string' ? c : c.slug));
      setCategories(['all', ...slugs]);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchAll().finally(() => setLoading(false));
  }, [fetchAll]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchAll();
    setRefreshing(false);
  }, [fetchAll]);

  // ── Filter (live, no extra API call) ─────────────────────────────────────
  const filtered = useMemo(() => {
    let list = products;

    if (selected !== 'all') {
      list = list.filter((p) => p.category === selected);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      );
    }

    return list;
  }, [products, selected, query]);

  // ── Render helpers ────────────────────────────────────────────────────────
  function renderItem({ item }) {
    return (
      <ProductCard
        product={item}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
      />
    );
  }

  function renderEmpty() {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text style={styles.emptyTitle}>Produk tidak ditemukan</Text>
        <Text style={styles.emptyMsg}>Coba kata kunci atau kategori lain</Text>
      </View>
    );
  }

  // ── States ────────────────────────────────────────────────────────────────
  if (loading) return <LoadingState message="Memuat produk..." />;
  if (error)
    return (
      <LoadingState
        error={error}
        onRetry={() => {
          setLoading(true);
          fetchAll().finally(() => setLoading(false));
        }}
      />
    );

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} placeholder="Cari produk..." />
      <CategoryFilter categories={categories} selected={selected} onSelect={setSelected} />

      <View style={styles.countBar}>
        <Text style={styles.countText}>
          {filtered.length} produk{query || selected !== 'all' ? ' ditemukan' : ' tersedia'}
        </Text>
      </View>

      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[C.primary]}
            tintColor={C.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        // Performance
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={8}
        removeClippedSubviews={true}
        getItemLayout={(_, index) => ({
          length: CARD_WIDTH * 0.85 + 80,
          offset: (CARD_WIDTH * 0.85 + 80) * Math.floor(index / 2),
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  countBar: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EDE8E4',
  },
  countText: {
    fontSize: 12,
    color: C.muted,
    fontWeight: '500',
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
    alignItems: 'center',
    paddingTop: 64,
    gap: 10,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  emptyMsg: {
    fontSize: 13,
    color: C.muted,
  },
});
