import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from './../Containers/Auth/LoginScreen';
import SignupScreen from './../Containers/Auth/SignupScreen';
import ForgetPasswordfile from '../Containers/Auth/forgetPasswordfile';
const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      // intialRouteName="SignupScreen"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="SignupScreen" component={SignupScreen} />
      <Stack.Screen name="ForgetPasswordfile" component={ForgetPasswordfile} />
    </Stack.Navigator>
  );
}
