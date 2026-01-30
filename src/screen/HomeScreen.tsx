// import {  } from "$/component/shim";

// navigation/TabNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// You might need to install vector icons for a better look, e.g., using Expo: npx expo install @expo/vector-icons
import ExpenseTab from './home/ExpenseTab'; 
import TimetableTab from './home/TimetableTab';
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const getTabBarIcon = ({ focused, color, size, routeName }: { focused: boolean; color: string; size: number; routeName: string }) => {
  let iconName: string = "";
  if (routeName === 'Expense') {
    iconName = "💵";
  } else if (routeName === 'Timetable') {
    iconName = "📆";
  }
  return <Text>{iconName}</Text>;
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => getTabBarIcon({ focused, color, size, routeName: route.name }),
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        headerShown: false, // Hides the header inside the tabs if you want a custom one
      })}
    >
      <Tab.Screen name="Expense" component={ExpenseTab} />
      <Tab.Screen name="Timetable" component={TimetableTab} />
      {/* <Tab.Screen name="Calendar" component={CalendarScreen} /> */}
    </Tab.Navigator>
  );
};

export default TabNavigator;
