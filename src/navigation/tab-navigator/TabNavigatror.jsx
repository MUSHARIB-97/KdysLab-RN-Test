import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../../screens/homeScreen';
import Prescription from '../../screens/prescriptionScreen/index';
import FindDoctor from '../../screens/findDoctorScreen/index';
import More from '../../screens/moreScreen/index';
import CustomTabBar from './tabStyle';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Prescription" component={Prescription} />
      <Tab.Screen name="Center" component={Home} />
      <Tab.Screen name="Doctor" component={FindDoctor} />
      <Tab.Screen name="More" component={More} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
