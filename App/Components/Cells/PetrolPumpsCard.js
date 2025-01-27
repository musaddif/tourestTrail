// UserCard.js

import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import style from '../../Containers/Drawer/CarScreenStyle';
import TextTicker from 'react-native-text-ticker';
import icons from '../../Assest/icons';
import LinearGradient from 'react-native-linear-gradient';
import Colors from '../../Theme/Color';

const HospitalCard = ({onPress, user}) => {
  const image = user.imageURLs && user.imageURLs[0];

  return (
    <View style={style.s1}>
      <View style={style.s2}>
        <View style={style.s3}>
          <Image source={{uri: image}} style={style.s4} />
        </View>
        <View style={style.s5}>
          <Text style={style.s6}>{user.petrolPumpName}</Text>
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
              <Text style={style.s15}>{user.time}</Text>
            </View>
          </View>
          <View style={style.s11}>
            <View style={style.s12}>
              <View style={style.s13}>
                <Image source={icons.star22} style={style.star222} />
              </View>
              <View style={{width: '45%', height: 20, marginTop: 8}}>
                <Text style={style.s15}>{user.rating}</Text>
              </View>
            </View>

           
            <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={{ width: '46%', height: 32,marginTop:10 }}>
            <LinearGradient
           start={{ x: 0.4, y: 0.5 }}
            end={{ x: 0.7, y: 0 }}
            colors={['#53A9DA', '#71C6D9']}
             style={{
             flex: 1,
             justifyContent: 'center', 
             alignItems: 'center', 
             borderRadius: 8, 
             }}>
           <Text
             style={{
             fontSize: 12,
             fontWeight: '500',
             color: Colors.white,
             }}>
              Visit Now
           </Text>
            </LinearGradient>
          </TouchableOpacity>

          </View>
        </View>
      </View>
    </View>
  );
};

export default HospitalCard;
