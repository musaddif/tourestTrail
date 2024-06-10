import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {NavigationContainer} from '@react-navigation/native';
import AuthStack from './AuthNavigator';
import DrawerStack from './DrawerNavigator';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    // <NavigationContainer>
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen
        name="AuthStack"
        component={AuthStack}
        options={{headerShown: false}}
      />
      <Stack.Screen name="AppStack" component={DrawerStack} />
    </Stack.Navigator>
    // </NavigationContainer>
  );
}
export default AppNavigator;
