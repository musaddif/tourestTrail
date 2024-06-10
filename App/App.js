import React from 'react';
import 'react-native-gesture-handler';import AuthNavigator from './Navigators/AuthNavigator';
import {NavigationContainer} from '@react-navigation/native';
import AppNavigator from './Navigators/AppNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
