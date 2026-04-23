import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { IMAGES } from '../assets/images/images';
import { COLORS } from '../assets/colors';

const ItemCard = ({
  image = IMAGES.exclusive1,
  title = 'Wonder Match Cheek & Lip 4-in-1 Liquid',
  price = '150 AED',
  discount = 20,
  rating = 5.5,
  category = 'Makeup Essential',
  color = 'red',
  tags = ['Beauty & Nature', 'Health Essential'],
  onPress,
  onAddToCart,
  onFavorite,
}) => {
  return (
    <Pressable style={styles.card} activeOpacity={0.8} onPress={onPress}>
      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} />

        {/* Favorite */}
        <TouchableOpacity style={styles.favoriteBtn} onPress={onFavorite}>
          <Image source={IMAGES.heart} style={styles.icon} />
        </TouchableOpacity>

        {/* Discount */}
        {discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discount}%</Text>
            <Text style={styles.discountTextSmall}>OFF</Text>
          </View>
        )}

        {/* Rating */}
        <View style={styles.rating}>
          <Image source={IMAGES.star} style={styles.starIcon} />
          <Text style={styles.ratingText}>{rating}</Text>
        </View>

        {/* Add to Cart */}
        <TouchableOpacity style={styles.cartBtn} onPress={onAddToCart}>
          <Image source={IMAGES.addCart} style={styles.cartIcon} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Category */}
        <View style={[styles.categoryTag, { backgroundColor: color }]}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={styles.categoryText}
          >
            {category}
          </Text>
          <Image source={IMAGES.fire} style={styles.fireIcon} />
        </View>

        {/* Title */}
        <Text numberOfLines={2} style={styles.title}>
          {title}
        </Text>

        {/* Price */}
        <Text style={styles.price}>{price}</Text>

        {/* Tags */}
        <View style={styles.tagRow}>
          {tags.map((tag, index) => (
            <View key={index} style={styles.tag}>
              <Text
                style={styles.tagText}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {tag}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
};

export default ItemCard;

const styles = StyleSheet.create({
  card: {
    width: 170,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    elevation: 2,
    overflow: 'hidden',
    marginHorizontal: 6,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.grey,
  },

  imageContainer: {
    height: 150,
    backgroundColor: COLORS.grey,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },

  favoriteBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  icon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },

  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: COLORS.primary,
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: 4,
    alignItems: 'center',
  },

  discountText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },

  discountTextSmall: {
    color: COLORS.white,
    fontSize: 10,
  },

  rating: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F59E0B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },

  starIcon: {
    width: 14,
    height: 14,
    tintColor: COLORS.white,
    marginRight: 4,
    resizeMode: 'contain',
  },

  ratingText: {
    color: COLORS.white,
    fontSize: 12,
  },

  cartBtn: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 20,
    padding: 6,
  },

  cartIcon: {
    width: 18,
    height: 18,
    tintColor: COLORS.primary,
    resizeMode: 'contain',
  },

  content: {
    padding: 8,
  },

  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    marginBottom: 6,
    gap: 8,
  },

  categoryText: {
    color: COLORS.white,
    fontSize: 12,
    marginRight: 4,
  },

  fireIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },

  title: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },

  price: {
    fontSize: 15,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 6,
  },

  tagRow: {
    flexDirection: 'row',
  },

  tag: {
    backgroundColor: COLORS.grey,
    padding: 4,
    borderRadius: 4,
    marginRight: 6,
    flex: 1,
    alignItems: 'center',
  },

  tagText: {
    fontSize: 11,
  },
});
