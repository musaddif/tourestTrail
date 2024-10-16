import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import AuthStack from './AuthNavigator';
import DrawerStack from './DrawerNavigator';
import SplashScreen from '../Containers/Auth/SplashScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    // <Tourists trail screen>
    <Stack.Navigator initialRouteName="Spalsh">
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="AuthStack"
        component={AuthStack}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AppStack"
        component={DrawerStack}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
    // </NavigationContainer>
  );
}
export default AppNavigator;
