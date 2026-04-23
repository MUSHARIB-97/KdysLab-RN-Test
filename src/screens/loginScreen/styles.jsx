import { StyleSheet } from 'react-native';
import { COLORS } from '../../assets/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  /* Header */
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  backButton: {},

  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.white,
    flex: 1,
    textAlign: 'center',
  },

  /* Body */
  body: {
    flex: 1,
    backgroundColor: '#FCFCFC',
    marginTop: 20,
    borderTopLeftRadius: 150,
    paddingHorizontal: 20,
    paddingVertical: 50,
  },

  content: {
    alignItems: 'center',
  },

  logo: {
    width: 143,
    height: 43,
    marginBottom: 30,
    resizeMode: 'contain',
  },

  /* Form */
  form: {
    width: '100%',
  },

  label: {
    fontSize: 14,
    marginBottom: 8,
    color: COLORS.text,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryDark,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 20,
  },

  inputIcon: {
    width: 18,
    height: 18,
    marginRight: 10,
    resizeMode: 'contain',
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },

  button: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.borderGrey,
  },

  dividerText: {
    marginHorizontal: 10,
    fontSize: 16,
    color: COLORS.text,
  },

  socialButton: {
    alignSelf: 'center',
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 10,
    elevation: 3,
  },

  googleIcon: {
    width: 24,
    height: 24,
  },
});

export default styles;
