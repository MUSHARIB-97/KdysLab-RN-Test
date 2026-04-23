import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../assets/colors';

const { width } = Dimensions.get('window');

export const ITEM_WIDTH = width * 0.9;
export const SPACING = 10;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingBottom: 20,
  },

  sliderWrapper: {
    backgroundColor: '#fff',
    paddingVertical: 10,
  },

  card: {
    width: ITEM_WIDTH,
    height: 180,
    borderRadius: 15,
    overflow: 'hidden',
    marginRight: SPACING,
    backgroundColor: COLORS.white,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginHorizontal: 4,
  },

  categoryWrapper: {
    marginTop: 15,
  },

  categoryContainer: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginHorizontal: 10,
  },

  categoryText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  categoryList: {
    marginVertical: 12,
    backgroundColor: COLORS.white,
    padding: 12,
  },

  CatCard: {
    width: 100,
    backgroundColor: '#DADADA',
    borderRadius: 12,
    marginRight: 8,
    alignItems: 'center',
    elevation: 3,
  },

  CatCardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },

  catGradient: {
    width: '100%',
    paddingVertical: 10,
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
  },

  CatCardText: {
    fontSize: 13,
    textAlign: 'center',
    color: COLORS.white,
    fontWeight: '600',
  },

  bottomBannerWrapper: {
    backgroundColor: COLORS.white,
    padding: 12,
    alignItems: 'center',
    elevation: 3,
  },

  bottomBanner: {
    width: '100%',
    height: 170,
    resizeMode: 'cover',
  },
  exclusiveList: {
    marginTop: 12,
    backgroundColor: COLORS.white,
    paddingLeft: 8,
  },
});

export default styles;
