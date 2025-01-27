import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ScrollView,
  FlatList,
} from 'react-native';
import Colors from '../../Theme/Color';
import Feather from 'react-native-vector-icons/Feather';
import styles from './HomeScreenStyle';
import style from './CarScreenStyle';
import Places from './Hospital.json';
import HospitalCard from '../../Components/Cells/HospitalCard';
import { FloatingAction } from 'react-native-floating-action';
import icons from '../../Assest/icons'; 

const FoodScreen = ({navigation}) => {
  const [name, setName] = useState('');
    const actions = [
      {
        text: 'Add Hospital',
        color: "#01B2B2", // Button background color
        icon: icons.hospital, // Ensure this is a properly styled and colored icon
        name: 'bt_add',
        position: 1,
      },
    ];

  const show = () => {
    Alert.alert('Show Name: ', name);
  };

  return (
    <View style={style.mainContainer}>
          <View style={style.mainContainer2}>
            <View style={styles.view42}>
              <View style={styles.view5}>
                <TouchableOpacity style={styles.touch2}>
                  <Feather name="search" size={24} />
                </TouchableOpacity>
                <TextInput
                  style={styles.text5}
                  placeholder="Search Hospital"
                  value={name}
                  color="black"
                  keyboardType="email-address"
                  onChangeText={text => setName(text)}
                />
              </View>
            </View>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={Places}
              renderItem={({item}) => (
                <HospitalCard
                  user={item}
                  onPress={() => navigation.navigate('FoodDetail', {item})}
                />
              )}
              contentContainerStyle={{paddingBottom: 150}}
            />
          </View>
              <FloatingAction
                      actions={actions}
                      color="#01B2B2" // Set the FAB color
                      onPressItem={name => {
                        if (name === 'bt_add') {
                          navigation.navigate('RegistrationHospital'); // Navigate to Add Registration Form
                        }
                      }}
                    />
        </View>
  );
};

export default FoodScreen;
