import { Image, Text, View, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';
import styles from './styles';
import { IMAGES } from './../../assets/images/images';
import { useNavigation } from '@react-navigation/native';

const Login = () => {
  const [email, setEmail] = useState('');
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Image source={IMAGES.arrowBack} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Login</Text>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <View style={styles.content}>
          <Image source={IMAGES.logo} style={styles.logo} />

          {/* Form */}
          <View style={styles.form}>
            {/* Email Label */}
            <Text style={styles.label}>Email</Text>

            {/* Input Field */}
            <View style={styles.inputContainer}>
              <Image source={IMAGES.emailIcon} style={styles.inputIcon} />
              <TextInput
                placeholder="johnsmith@gmail.com"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />
            </View>

            {/* Continue Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('TabNav')}
            >
              <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>OR LOGIN WITH</Text>
              <View style={styles.line} />
            </View>

            {/* Google Login */}
            <TouchableOpacity style={styles.socialButton}>
              <Image source={IMAGES.google} style={styles.googleIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Login;
