import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from './../Containers/Auth/LoginScreen';
import SignupScreen from './../Containers/Auth/SignupScreen';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="SignupScreen" component={SignupScreen} />
    </Stack.Navigator>
  );
}
