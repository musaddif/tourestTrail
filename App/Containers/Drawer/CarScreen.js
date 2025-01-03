import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { FloatingAction } from 'react-native-floating-action';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../Theme/Color';
import styles from './HomeScreenStyle';
import style from './CarScreenStyle';
import Places from './Car.json';
import CarCard from '../../Components/Cells/carCard';
import icons from '../../Assest/icons'; // Ensure icons.car has the correct path and color.

const CarScreen = ({ navigation }) => {
  const [name, setName] = useState('');

  // Floating Action Button actions
  const actions = [
    {
      text: 'Add Vehicle',
      color: "#01B2B2", // Button background color
      icon: icons.car, // Ensure this is a properly styled and colored icon
      name: 'bt_add',
      position: 1,
    },
  ];

  return (
    <View style={style.mainContainer}>
      {/* Search Section */}
      <View style={style.mainContainer2}>
        <View style={styles.view42}>
          <View style={styles.view5}>
            <TouchableOpacity style={styles.touch2}>
              <Feather name="search" size={24} />
            </TouchableOpacity>
            <TextInput
              style={styles.text5}
              placeholder="Search"
              value={name}
              color="black"
              keyboardType="email-address"
              onChangeText={text => setName(text)}
            />
          </View>
        </View>

        {/* Car List */}
        <FlatList
          showsVerticalScrollIndicator={false}
          data={Places}
          renderItem={({ item }) => (
            <CarCard
              user={item}
              onPress={() => navigation.navigate('CarDetails', { item })}
            />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>

      {/* Floating Action Button */}
      <FloatingAction
        actions={actions}
        color="#01B2B2" // Set the FAB color
        onPressItem={name => {
          if (name === 'bt_add') {
            navigation.navigate('AddRegistration'); // Navigate to Add Registration Form
          }
        }}
      />
    </View>
  );
};

export default CarScreen;
