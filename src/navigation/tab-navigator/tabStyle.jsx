import React from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { IMAGES } from './../../assets/images/images';
import { COLORS } from '../../assets/colors';

const CustomTabBar = ({ state, navigation }) => {
  return (
    <View style={styles.container}>
      {/* Background Bar */}
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          if (route.name === 'Center') {
            return (
              <View key={index} style={styles.centerWrapper}>
                <TouchableOpacity style={styles.centerButton}>
                  <Image source={IMAGES.care} style={styles.centerIcon} />
                </TouchableOpacity>
              </View>
            );
          }

          const icon =
            route.name === 'Home'
              ? IMAGES.home
              : route.name === 'Prescription'
              ? IMAGES.prescription
              : route.name === 'Doctor'
              ? IMAGES.search
              : IMAGES.more;

          return (
            <TouchableOpacity
              key={index}
              style={styles.tabItem}
              onPress={() => navigation.navigate(route.name)}
            >
              <Image
                source={icon}
                style={[
                  styles.icon,
                  { tintColor: isFocused ? '#FFD54F' : '#fff' },
                ]}
              />
              <Text
                style={[
                  styles.label,
                  { color: isFocused ? '#FFD54F' : '#fff' },
                ]}
              >
                {route.name}
              </Text>

              {/* Notification badge (for More) */}
              {/* {route.name === 'More' && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>8</Text>
                </View>
              )} */}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#0F766E',
    height: 70,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    width: 22,
    height: 22,
    marginBottom: 3,
  },

  label: {
    fontSize: 11,
  },

  /* Center Button */
  centerWrapper: {
    // position: 'absolute',
    top: -30,
    alignSelf: 'center',
  },

  centerButton: {
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: '#0F766E',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#E6F4F1',
  },

  centerIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },

  //   /* Badge */
  //   badge: {
  //     position: 'absolute',
  //     top: -5,
  //     right: -10,
  //     backgroundColor: 'red',
  //     borderRadius: 10,
  //     paddingHorizontal: 5,
  //   },

  //   badgeText: {
  //     color: '#fff',
  //     fontSize: 10,
  //   },
});
