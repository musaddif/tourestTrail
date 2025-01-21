import React, {useEffect} from 'react';
import {View} from 'react-native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeScreen from './../Containers/Drawer/HomeScreen';
import DetailPage from '../Containers/Drawer/DetailPage';
import Review from '../Containers/Drawer/Review';
import Map from '../Containers/Drawer/Map';
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
import Colors from '../Theme/Color';
import Style from './NavigationStyle';
import SideBar from './SideBar';
import Icon from 'react-native-vector-icons/Ionicons';
import CarScreen from '../Containers/Drawer/CarScreen';
import CarDetailScreen from '../Containers/Drawer/CarDetailScreen';
import HotelScreen from '../Containers/Drawer/HotelScreen';
import HotelDetailScreen from '../Containers/Drawer/HotelDetailScreen';
import FoodScreen from '../Containers/Drawer/FoodScreen';
import HospitalDetailScreen from '../Containers/Drawer/HospitalDetailScreen';
import SeeMoreScreen from '../Containers/Drawer/SeeMoreScreen';
import BioScreen from '../Containers/Drawer/About_Us';
import More from '../Containers/Drawer/More';
import SaveScreen from '../Containers/Drawer/SaveScreen';
import AddRegistrationCar from '../Containers/Drawer/AddRegistrationCar';

function HomeStack() {
  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen name='AddRegistration' component={AddRegistrationCar}options={{title: 'Vehicle Registration Form'}}/>
      <Stack.Screen
        name="DetailPage"
        component={DetailPage}
        options={{headerShown: false}}
      />

      <Stack.Screen name="Reviews" component={Review} />
      <Stack.Screen name="Maps" component={Map} />
      <Stack.Screen name="Cars" component={CarScreen} options={{title: 'Vehicles'}} />
      <Stack.Screen
        name="CarDetails"
        component={CarDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen name="Hotels" component={HotelScreen} />
      <Stack.Screen
        name="HotelDetail"
        component={HotelDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Food"
        component={FoodScreen}
        options={{title: 'Hospitals'}}
      />
      <Stack.Screen
        name="FoodDetail"
        component={HospitalDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MoreScreen"
        component={More}
        options={{headerShown: false}}
      />
      <Stack.Screen name="SaveScreen" component={SaveScreen} />
      <Stack.Screen
        name="SeeMore"
        component={SeeMoreScreen}
        options={{title: 'Popular Places'}}
      />
      <Stack.Screen
        name="BioScreen"
        component={BioScreen}
        options={{title: 'About Us'}}
      />
    </Stack.Navigator>
  );
}

function DrawerStack() {
  return (
    <Drawer.Navigator
      initialRouteName="HomeScreen1"
      drawerContent={props => (
        <View
        // style={Style.drawer}
        >
          {/* <SideBar {...props} />
          <LogOutButton /> */}
        </View>
      )}
      drawerStyle={{
        drawerBackgroundColor: Colors.transparent,
        drawerText: Colors.text,
      }}
      screenOptions={{
        drawerActiveTintColor: Colors.white,
        drawerActiveBackgroundColor: Colors.primary,
        drawerInactiveBackgroundColor: Colors.transparent,
        headerShown: false,
        headerTitleAlign: 'center',
        // headerTitleStyle: Style.headerText,
      }}>
      <Drawer.Screen
        name="HomeScreen1"
        component={HomeStack}
        options={{
          title: 'admin',
          drawerIcon: ({focused, color, size}) => (
            <Image
              source={icons.userDrawer}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                tintColor: focused ? Colors.white : Colors.primary,
              }}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
export default DrawerStack;
