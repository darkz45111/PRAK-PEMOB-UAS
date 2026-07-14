import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const { width } = Dimensions.get('window');
export const CARD_WIDTH = (width - 48) / 2;

const C = {
  primary: '#7B1E1E',
  gold: '#C9A84C',
  white: '#FFFFFF',
  surface: '#FFFFFF',
  text: '#1A1A1A',
  muted: '#6B6258',
  lightBg: '#F7F4F2',
};

/**
 * ProductCard – grid card for FlatList.
 * Props: product, onPress
 */
export default function ProductCard({ product, onPress }) {
  const { state, dispatch } = useApp();
  const isWished = state.wishlist.some((p) => p.id === product.id);

  function toggleWish() {
    if (isWished) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    }
  }

  const finalPrice = product.price * (1 - (product.discountPercentage || 0) / 100);
  const hasDiscount = product.discountPercentage > 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.88}>
      {/* Thumbnail */}
      <View style={styles.imgWrap}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.img}
          resizeMode="cover"
        />
        {hasDiscount && (
          <View style={styles.discBadge}>
            <Text style={styles.discText}>-{Math.round(product.discountPercentage)}%</Text>
          </View>
        )}
        <TouchableOpacity style={styles.heartBtn} onPress={toggleWish} hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}>
          <Ionicons
            name={isWished ? 'heart' : 'heart-outline'}
            size={17}
            color={isWished ? C.primary : C.white}
          />
        </TouchableOpacity>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.category} numberOfLines={1}>
          {product.category?.replace(/-/g, ' ')}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={11} color={C.gold} />
          <Text style={styles.ratingTxt}> {product.rating?.toFixed(1)}</Text>
        </View>

        {/* Price */}
        <Text style={styles.price}>${finalPrice.toFixed(2)}</Text>
        {hasDiscount && (
          <Text style={styles.origPrice}>${product.price.toFixed(2)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: C.surface,
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#3D1A1A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  imgWrap: {
    position: 'relative',
    backgroundColor: C.lightBg,
  },
  img: {
    width: '100%',
    height: CARD_WIDTH * 0.85,
  },
  discBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: C.primary,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  discText: {
    color: C.white,
    fontSize: 10,
    fontWeight: '700',
  },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 16,
    padding: 5,
  },
  info: {
    padding: 10,
  },
  category: {
    fontSize: 10,
    color: C.primary,
    fontWeight: '700',
    textTransform: 'capitalize',
    letterSpacing: 0.3,
    marginBottom: 3,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: C.text,
    lineHeight: 18,
    marginBottom: 5,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  ratingTxt: {
    fontSize: 11,
    color: C.muted,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: C.primary,
  },
  origPrice: {
    fontSize: 11,
    color: C.muted,
    textDecorationLine: 'line-through',
    marginTop: 1,
  },
});
