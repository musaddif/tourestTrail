import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';

import TextTicker from 'react-native-text-ticker';
import icons from '../../Assest/icons';
import Color from '../../Theme/Color';
import style from '../../Components/Cells/carCardStyle';
const HotelCard = ({onPress, user}) => {
  const image = user.imageURLs && user.imageURLs[0];

  return (
    <View style={style.s1}>
      <View style={style.s2}>
        <View style={style.s3}>
          <Image source={{uri: image}} style={style.s4} />
        </View>
        <View style={style.s5}>
          <Text style={style.s6}>{user.hotelname}</Text>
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
          <View style={style.s11}>
            <View style={style.s12}>
              <View style={style.s13}>
                <Image source={icons.star} style={style.star222} />
              </View>
              <View style={style.s14}>
                <Text style={style.s15}>{user.rating}</Text>
              </View>
            </View>
          </View>   
            <View style={{flexDirection:"row",width:"100%"}}>
                   <View style={style.s18}>
                      <View style={style.s19}>
                        <Text style={style.s20}>{user.price}</Text>
                      </View>
                      <View style={style.s21}>
                        <Text style={style.s22}>Per Night</Text>
                      </View>
                    </View>
                    <View style={style.s33}>
                    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={style.s34}>
                      <Text style={style.s35}>Book Now</Text></TouchableOpacity>
                      </View>
                   </View>
        </View>
      </View>
    </View>
  );
};

export default HotelCard;
