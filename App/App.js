import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {Text, View, Image} from 'react-native';
import AuthNavigator from './Navigators/AuthNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <AuthNavigator />
    </NavigationContainer>
  );
}
