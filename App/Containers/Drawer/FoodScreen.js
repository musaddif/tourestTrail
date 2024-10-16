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
import Places from './Food.json';
import FoodCard from '../../Components/Cells/FoodCard';

const FoodScreen = ({navigation}) => {
  const [name, setName] = useState('');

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
                  placeholder="Search"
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
                <FoodCard
                  user={item}
                  onPress={() => navigation.navigate('FoodDetail', {item})}
                />
              )}
              contentContainerStyle={{paddingBottom: 200}}
            />
          </View>
        </View>
  );
};

export default FoodScreen;
