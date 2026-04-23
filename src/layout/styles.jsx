import { StyleSheet } from 'react-native';
import { COLORS } from './../assets/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    height: 70,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 25,
    paddingHorizontal: 12,
    width: '80%',
  },

  searchIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
    tintColor: COLORS.grey,
    resizeMode: 'contain',
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.grey,
  },

  cartIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  banner: {
    backgroundColor: COLORS.white,
    padding: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
  },

  bannerText: {
    color: COLORS.text,
    fontSize: 13,
    flex: 1,
    marginHorizontal: 4,
  },

  btn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 50,
  },

  btnText: {
    color: COLORS.white,
    fontSize: 12,
  },

  scrollContent: {
    paddingBottom: 70,
    flexGrow: 1,
    backgroundColor: COLORS.grey,
  },
});

export default styles;
