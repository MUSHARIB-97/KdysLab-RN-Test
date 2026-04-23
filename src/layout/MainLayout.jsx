import {
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React from 'react';
import { IMAGES } from '../assets/images/images';
import styles from './styles';

const MainLayout = ({ children }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.inputContainer}>
          <Image source={IMAGES.search} style={styles.searchIcon} />
          <TextInput
            placeholder="Search Here"
            style={styles.input}
            placeholderTextColor="#C8C8C8"
          />
        </View>

        <Image source={IMAGES.cart} style={styles.cartIcon} />
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          DELIVER TO: Dubai, United Arab Emirates
        </Text>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Change</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {children}
      </ScrollView>
    </View>
  );
};

export default MainLayout;
