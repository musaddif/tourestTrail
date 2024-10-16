// UserCard.js

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import styles from '../../Containers/Drawer/HomeScreenStyle';
import icons from '../../Assest/icons';
import Color from '../../Theme/Color';
const PlaceCard = ({onPress, user}) => {
  const image = user.imageURLs && user.imageURLs[0];
  //console.log('user: ', image);

  return (
    <TouchableOpacity style={styles.v111} activeOpacity={0.9} onPress={onPress}>
      <Image source={{uri: image}} style={styles.v12} />
      <View style={styles.v13}>
        <View style={styles.v14}>
          <Text style={styles.v15}>{user.location}</Text>
        </View>
        <View style={styles.v16}>
          <Image
            source={icons.save}
            style={{
              height: 24,
              width: 24,
              tintColor: Color.secondary,
            }}
          />
        </View>
      </View>
      <View style={styles.v19}>
        <View>
          <Image
            source={icons.location}
            style={{
              height: 24,
              width: 24,
              tintColor: Color.secondary,
            }}
          />
        </View>
        <View>
          <Text style={styles.v20}>{user.city}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PlaceCard;
