import React, { useState, useRef } from 'react';
import {
  View, Text, Image, ScrollView, FlatList,
  TouchableOpacity, Alert, Animated, Dimensions, Modal, StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import CustomButton from '../components/CustomButton';

const { width } = Dimensions.get('window');

const C = {
  primary: '#7B1E1E', gold: '#C9A84C', white: '#FFFFFF',
  bg: '#F7F4F2', surface: '#FFFFFF', text: '#1A1A1A',
  muted: '#6B6258', border: '#EDE8E4', green: '#2E7D32',
  greenBg: '#E8F5E9', redBg: '#FFEBEE',
};

function Stars({ rating, size = 15 }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => {
        const name = i <= Math.floor(rating) ? 'star' : i - rating < 1 ? 'star-half' : 'star-outline';
        return <Ionicons key={i} name={name} size={size} color={C.gold} />;
      })}
    </View>
  );
}

function SuccessModal({ visible, product, onClose }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }),
      ]).start();
    } else {
      scaleAnim.setValue(0);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <Animated.View style={[styles.modalOverlay, { opacity: fadeAnim }]}>
        <Animated.View style={[styles.modalCard, { transform: [{ scale: scaleAnim }] }]}>
          <Ionicons name="checkmark-circle" size={72} color="#2E7D32" />
          <Text style={styles.successTitle}>Pesanan Berhasil! 🎉</Text>
          <Text style={styles.successMsg}>
            Pesananmu untuk{'\n'}
            <Text style={styles.successProduct}>{product?.title}</Text>
            {'\n'}telah dikirim ke penjual.{'\n'}Penjual akan segera menghubungimu.
          </Text>
          <View style={styles.successInfo}>
            <Text style={styles.successInfoTxt}>📦 Estimasi konfirmasi: 1×24 jam</Text>
            <Text style={styles.successInfoTxt}>📋 Cek Riwayat Pembelian di Profil</Text>
          </View>
          <TouchableOpacity style={styles.successBtn} onPress={onClose}>
            <Text style={styles.successBtnTxt}>Oke, Mengerti!</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { state, dispatch } = useApp();
  const [imgIndex, setImgIndex] = useState(0);
  const [buying,   setBuying]   = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isWished = state.wishlist.some((p) => p.id === product.id);
  const images   = product.images?.length > 0 ? product.images : [product.thumbnail];
  const finalPrice  = product.price * (1 - (product.discountPercentage || 0) / 100);
  const hasDiscount = product.discountPercentage > 0;

  function toggleWish() {
    if (isWished) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
      Alert.alert('Dihapus', 'Produk dihapus dari wishlist.');
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
      Alert.alert('Ditambahkan ❤️', 'Produk berhasil disimpan ke wishlist!');
    }
  }

  function handleBuy() {
    if (product.stock === 0) {
      Alert.alert('Stok Habis', 'Maaf, produk ini sedang tidak tersedia.');
      return;
    }
    Alert.alert(
      'Konfirmasi Pembelian',
      `Beli "${product.title}" seharga $${finalPrice.toFixed(2)}?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Beli Sekarang',
          onPress: () => {
            setBuying(true);
            setTimeout(() => {
              setBuying(false);
              dispatch({ type: 'ADD_PURCHASE', payload: product });
              setShowSuccess(true);
            }, 1500);
          },
        },
      ]
    );
  }

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.carouselWrap}>
          <FlatList
            data={images} horizontal pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => i.toString()}
            onMomentumScrollEnd={(e) =>
              setImgIndex(Math.round(e.nativeEvent.contentOffset.x / width))
            }
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.carouselImg} resizeMode="cover" />
            )}
          />
          {images.length > 1 && (
            <View style={styles.dots}>
              {images.map((_, i) => (
                <View key={i} style={[styles.dot, i === imgIndex && styles.dotActive]} />
              ))}
            </View>
          )}
          <TouchableOpacity style={styles.wishFab} onPress={toggleWish}>
            <Ionicons name={isWished ? 'heart' : 'heart-outline'} size={22} color={isWished ? C.primary : C.white} />
          </TouchableOpacity>
          {hasDiscount && (
            <View style={styles.ribbon}>
              <Text style={styles.ribbonTxt}>-{Math.round(product.discountPercentage)}%</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryTxt}>{product.category?.replace(/-/g, ' ')}</Text>
          </View>
          <Text style={styles.title}>{product.title}</Text>
          {product.brand ? <Text style={styles.brand}>oleh {product.brand}</Text> : null}

          <View style={styles.ratingRow}>
            <Stars rating={product.rating || 0} />
            <Text style={styles.ratingTxt}>{product.rating?.toFixed(1)} ({product.reviews?.length || 0} ulasan)</Text>
          </View>

          <View style={styles.priceBlock}>
            <Text style={styles.finalPrice}>${finalPrice.toFixed(2)}</Text>
            {hasDiscount && <Text style={styles.origPrice}>${product.price.toFixed(2)}</Text>}
          </View>

          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: product.stock > 0 ? C.greenBg : C.redBg }]}>
              <Ionicons name={product.stock > 0 ? 'checkmark-circle' : 'close-circle'} size={13} color={product.stock > 0 ? C.green : '#C0392B'} />
              <Text style={[styles.badgeTxt, { color: product.stock > 0 ? C.green : '#C0392B' }]}>
                {product.stock > 0 ? `Stok: ${product.stock}` : 'Habis'}
              </Text>
            </View>
            {product.shippingInformation ? (
              <View style={[styles.badge, { backgroundColor: '#E8EAF6' }]}>
                <Ionicons name="cube-outline" size={13} color="#3949AB" />
                <Text style={[styles.badgeTxt, { color: '#3949AB' }]}>{product.shippingInformation}</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
            <Text style={styles.desc}>{product.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Spesifikasi</Text>
            {[
              ['SKU', product.sku],
              ['Berat', product.weight ? `${product.weight} g` : null],
              ['Garansi', product.warrantyInformation],
              ['Kondisi', product.availabilityStatus],
              ['Min. Pesanan', product.minimumOrderQuantity ? `${product.minimumOrderQuantity} pcs` : null],
            ].filter(([, v]) => v).map(([label, value]) => (
              <View key={label} style={styles.specRow}>
                <Text style={styles.specLabel}>{label}</Text>
                <Text style={styles.specValue}>{value}</Text>
              </View>
            ))}
          </View>

          {product.tags?.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tag</Text>
              <View style={styles.tags}>
                {product.tags.map((tag, i) => (
                  <View key={i} style={styles.tag}>
                    <Text style={styles.tagTxt}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {product.reviews?.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ulasan Pembeli</Text>
              {product.reviews.slice(0, 3).map((r, i) => (
                <View key={i} style={styles.review}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.reviewAvatar}>
                      <Text style={styles.reviewAvatarTxt}>{r.reviewerName?.[0] || '?'}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.reviewerName}>{r.reviewerName}</Text>
                      <Stars rating={r.rating} size={12} />
                    </View>
                    <Text style={styles.reviewDate}>
                      {r.date ? new Date(r.date).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }) : ''}
                    </Text>
                  </View>
                  <Text style={styles.reviewComment}>{r.comment}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.actionBlock}>
            <CustomButton
              title={buying ? 'Memproses...' : '🛒  Beli Sekarang'}
              onPress={handleBuy}
              loading={buying}
              disabled={product.stock === 0}
              style={{ marginBottom: 12 }}
            />
            <CustomButton
              title={isWished ? '❤️  Hapus dari Wishlist' : '🤍  Simpan ke Wishlist'}
              onPress={toggleWish}
              variant={isWished ? 'outline' : 'gold'}
            />
          </View>
        </View>
      </ScrollView>

      <SuccessModal visible={showSuccess} product={product} onClose={() => setShowSuccess(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  carouselWrap: { position: 'relative', backgroundColor: C.surface },
  carouselImg: { width, height: 300 },
  dots: { position: 'absolute', bottom: 12, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { backgroundColor: C.white, width: 20 },
  wishFab: { position: 'absolute', top: 14, right: 14, backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: 22, padding: 9 },
  ribbon: { position: 'absolute', top: 14, left: 0, backgroundColor: C.primary, paddingVertical: 4, paddingLeft: 12, paddingRight: 14, borderTopRightRadius: 20, borderBottomRightRadius: 20 },
  ribbonTxt: { color: C.white, fontSize: 12, fontWeight: '800' },
  content: { backgroundColor: C.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22, marginTop: -22, padding: 20, paddingBottom: 40 },
  categoryPill: { alignSelf: 'flex-start', backgroundColor: '#F9EEE4', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 10 },
  categoryTxt: { fontSize: 11, color: C.primary, fontWeight: '700', textTransform: 'capitalize' },
  title: { fontSize: 20, fontWeight: '800', color: C.text, lineHeight: 28, marginBottom: 4 },
  brand: { fontSize: 13, color: C.muted, marginBottom: 10 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  ratingTxt: { fontSize: 12, color: C.muted },
  priceBlock: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  finalPrice: { fontSize: 28, fontWeight: '800', color: C.primary },
  origPrice: { fontSize: 16, color: C.muted, textDecorationLine: 'line-through' },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  badgeTxt: { fontSize: 12, fontWeight: '600' },
  section: { borderTopWidth: 1, borderTopColor: C.border, paddingTop: 18, marginBottom: 4 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: C.text, marginBottom: 10 },
  desc: { fontSize: 14, color: C.muted, lineHeight: 22 },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: C.border },
  specLabel: { fontSize: 13, color: C.muted },
  specValue: { fontSize: 13, color: C.text, fontWeight: '600', maxWidth: '60%', textAlign: 'right' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: C.bg, borderWidth: 1, borderColor: '#DDD3CC', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  tagTxt: { fontSize: 12, color: C.muted },
  review: { backgroundColor: C.bg, borderRadius: 10, padding: 12, marginBottom: 10 },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  reviewAvatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  reviewAvatarTxt: { color: C.white, fontWeight: '700', fontSize: 14 },
  reviewerName: { fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 2 },
  reviewDate: { fontSize: 11, color: C.muted },
  reviewComment: { fontSize: 13, color: C.muted, lineHeight: 19 },
  actionBlock: { marginTop: 20, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  modalCard: { backgroundColor: C.white, borderRadius: 24, padding: 28, alignItems: 'center', width: '100%', elevation: 12 },
  successTitle: { fontSize: 22, fontWeight: '800', color: C.text, marginBottom: 12, marginTop: 12, textAlign: 'center' },
  successMsg: { fontSize: 14, color: C.muted, textAlign: 'center', lineHeight: 22, marginBottom: 16 },
  successProduct: { fontWeight: '800', color: C.primary },
  successInfo: { backgroundColor: '#F0F4FF', borderRadius: 12, padding: 14, width: '100%', gap: 6, marginBottom: 20 },
  successInfoTxt: { fontSize: 13, color: '#3949AB', textAlign: 'center' },
  successBtn: { backgroundColor: C.primary, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 40, width: '100%', alignItems: 'center' },
  successBtnTxt: { color: C.white, fontWeight: '800', fontSize: 16 },
});