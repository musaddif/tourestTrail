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
import Places from './Mechanics.json';
import MechanicsCard from '../../Components/Cells/MechanicsCard';;
import icons from '../../Assest/icons';
import { FloatingAction } from 'react-native-floating-action';
const PetorlPumpScreen = ({navigation}) => {
  const [name, setName] = useState('');
   const actions = [
      {
        text: 'Add Your WorkShop',
        color: "#01B2B2", // Button background color
        icon: icons.workshop, // Ensure this is a properly styled and colored icon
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
              placeholder="Search WorkShop"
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
            <MechanicsCard
              user={item}
              onPress={() => navigation.navigate('MechanicsDetailScreens', {item})}
            />
          )}
          contentContainerStyle={{paddingBottom: 200}}
        />
      </View>
      <FloatingAction
        actions={actions}
        color="#01B2B2" 
        onPressItem={name => {
          if (name === 'bt_add') {
            navigation.navigate('AddWorkshopScreens'); 
          }
        }}
      />
    </View>
  );
};

export default PetorlPumpScreen;
