// UserCard.js

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import styles from '../../Containers/Drawer/HomeScreenStyle';
import icons from '../../Assest/icons';
import Color from '../../Theme/Color';
const MoorScreenCard = ({onPress, user}) => {
  const image = user.imageURLs && user.imageURLs[0];
  //console.log('user: ', image);

  return (
    <View style={styles.startImageStyle}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
       
        <Image source={require('../../Assest/Images/car.jpeg')}/>
      </TouchableOpacity>
      <View style={styles.v13}>
        <View style={styles.v14}>
          <Text style={styles.v15}>{user.location}</Text>
        </View>
        <View style={styles.saveicon1}>
          <Image source={icons.save} style={styles.saveicon22} />
        </View>
      </View>
      <View style={styles.v19}>
        <View>
          <Image source={icons.location} style={styles.loactionIcon} />
        </View>
        <View>
          <Text style={styles.v20}>{user.city}</Text>
        </View>
      </View>
    </View>
  );
};

export default MoorScreenCard;
