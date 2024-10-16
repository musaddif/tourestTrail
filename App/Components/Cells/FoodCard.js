// UserCard.js

import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import style from '../../Containers/Drawer/CarScreenStyle';
import TextTicker from 'react-native-text-ticker';
import icons from '../../Assest/icons';

const FoodCard = ({onPress, user}) => {
  const image = user.imageURLs && user.imageURLs[0];

  return (
    <View style={style.s1}>
      <View style={style.s2}>
        <View style={style.s3}>
          <Image source={{uri: image}} style={style.s4} />
        </View>
        <View style={style.s5}>
          <Text style={style.s6}>{user.Hotelname}</Text>
          <View style={style.s7}>
            <View style={style.s8}>
              <Image source={icons.location} style={style.loc12} />
            </View>
            <View style={style.s9}>
              <TextTicker
                style={style.s10}
                duration={3000}
                loop
                bounce
                repeatSpacer={50}
                marqueeDelay={1000}>
                {user.location}
              </TextTicker>
            </View>
          </View>
          <View style={style.s12}>
            <View style={style.s13}>
              <Image source={icons.time} style={style.star222} />
            </View>
            <View style={style.s14}>
              <Text style={style.s15}>{user.time} min</Text>
            </View>
          </View>
          <View style={style.s11}>
            <View style={style.s12}>
              <View style={style.s13}>
                <Image source={icons.star22} style={style.star222} />
              </View>
              <View style={style.s14}>
                <Text style={style.s15}>{user.rating}</Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={onPress}
              activeOpacity={0.7}
              style={style.s16}>
              <Text style={style.s17}>Join Us</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FoodCard;
