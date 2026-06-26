import React, {useEffect} from 'react';
import {View, Image} from 'react-native';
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
import icons from '../Assest/icons';
import CarScreen from '../Containers/Drawer/CarScreen';
import CarDetailScreen from '../Containers/Drawer/CarDetailScreen';
import HotelScreen from '../Containers/Drawer/HotelScreen';
import HotelDetailScreen from '../Containers/Drawer/HotelDetailScreen';
import FoodScreen from '../Containers/Drawer/FoodScreen';
import HospitalDetailScreen from '../Containers/Drawer/HospitalDetailScreen';
import SeeMoreScreen from '../Containers/Drawer/SeeMoreScreen';
import BioScreen from '../Containers/Drawer/About_Us';
import MoorScreen from '../Containers/Drawer/MoreScreen';
import SaveScreen from '../Containers/Drawer/SaveScreen';
import AddRegistrationCar from '../Containers/Drawer/AddRegistrationCar';
import PertrolPumpScreen from '../Containers/Drawer/PetorlPumpScreen';
import PetrolPumpDetailScreen from '../Containers/Drawer/PetrolPumpDetailScreen';
import HotelRegistration from '../Containers/Drawer/AddRegistrationHotel';
import AddRegistrationHospital from '../Containers/Drawer/AddRegistrationHospital';
import AddRegistrationPetrolPump from '../Containers/Drawer/AddRegistrationPetrolPump';
import MechanicsScreen from '../Containers/Drawer/MechanicsScreen';
import AddWorkshopScreen from '../Containers/Drawer/AddWorkshopScreen';
import MechanicsDetailScreen from '../Containers/Drawer/MechanicsDetailScreen';
import StoreScreen from '../Containers/Drawer/StoreScreen';
import StoreDetailScreen from '../Containers/Drawer/StoreDetailScreen';
import AddStoreRigistration from '../Containers/Drawer/AddStoreRigistration';
import RESCUE1122Screen from '../Containers/Drawer/RESCUE1122Screen';

function HomeStack() {
  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddRegistration"
        component={AddRegistrationCar}
        options={{title: 'Vehicle Registration Form'}}
      />
      <Stack.Screen
        name="AddStoreRigistrations"
        component={AddStoreRigistration}
        options={{title: 'Store Registration Form'}}
      />
      <Stack.Screen
        name="DetailPage"
        component={DetailPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RESCUE1122"
        component={RESCUE1122Screen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="StoreScreens"
        component={StoreScreen}
        options={{title: 'Stores'}}
      />
      <Stack.Screen
        name="StoreDetailScreens"
        component={StoreDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddRegistrationHotel"
        component={HotelRegistration}
        options={{title: 'Hotel Registration Form'}}
      />

      <Stack.Screen name="Reviews" component={Review} />
      <Stack.Screen name="Maps" component={Map} />
      <Stack.Screen
        name="Cars"
        component={CarScreen}
        options={{title: 'Vehicles'}}
      />
      <Stack.Screen
        name="RegistrationHospital"
        component={AddRegistrationHospital}
        options={{title: 'Register Hospital'}}
      />
      <Stack.Screen
        name="RegisterPetrolPump"
        component={AddRegistrationPetrolPump}
        options={{title: 'Register Petrol Pump'}}
      />
      <Stack.Screen
        name="CarDetails"
        component={CarDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddWorkshopScreens"
        component={AddWorkshopScreen}
        options={{title: 'Add Your Workshop'}}
      />
      <Stack.Screen name="Hotels" component={HotelScreen} />
      <Stack.Screen
        name="HotelDetail"
        component={HotelDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MechanicsScreens"
        component={MechanicsScreen}
        options={{title: 'Workshops'}}
      />
      <Stack.Screen
        name="PetrolPump"
        component={PertrolPumpScreen}
        options={{title: 'Petrol Pumps'}}
      />
      <Stack.Screen
        name="MechanicsDetailScreens"
        component={MechanicsDetailScreen}
        o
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
        name="MoreScreen1"
        component={MoorScreen}
        options={{title: 'More'}}
      />
      <Stack.Screen
        name="PetrolPumpDetailScree"
        component={PetrolPumpDetailScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SaveScreen"
        component={SaveScreen}
        options={{title: 'favorite'}}
      />
      <Stack.Screen
        name="SeeMore"
        component={SeeMoreScreen}
        options={{title: 'Popular Places'}}
      />
      <Stack.Screen
        name="BioScreen"
        component={BioScreen}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}

function DrawerStack() {
  return (
    <Drawer.Navigator
      initialRouteName="HomeScreen"
      drawerContent={props => <SideBar {...props} />}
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
