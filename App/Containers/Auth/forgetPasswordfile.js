import React, {useState} from 'react';
import {Text, View, Image, TextInput, TouchableOpacity} from 'react-native';
import Color from '../../Theme/Color';
import icons from '../../Assest/icons';
import style from './LoginScreenStyle';
import LinearGradient from 'react-native-linear-gradient';

const ForgetPasswordfile = () => {
  const [email, setEmail] = useState('');
  return (
    <View style={{flex: 1, backgroundColor: Color.white, width: '100%'}}>
      <View
        style={{
          height: 180,
          backgroundColor: '#53A9DA',
          width: '50%',
          left: '50%',
          borderBottomLeftRadius: 300,
        }}>
        <View
          style={{
            height: 160,
            backgroundColor: '#5399DA',
            width: '40%',
            left: '60%',
            borderBottomLeftRadius: 100,
            borderTopLeftRadius: 100,
            marginTop: 70,
          }}></View>
      </View>
      <View style={{marginLeft: '4%', marginRight: '4%', marginTop: 42}}>
        <View style={style.loginView}>
          <Text style={style.loginStyle}>Forget password</Text>
        </View>
        <View style={{marginTop: 24}}></View>

        <View style={style.inputContainer}>
          <View style={style.iconStyle}>
            <Image source={icons.mailinbox} style={{height: 24, width: 24}} />
          </View>
          <TextInput
            style={style.inputStyle}
            placeholder="Email"
            value={email}
            onChangeText={text => setEmail(text)}
          />
        </View>
        <TouchableOpacity activeOpacity={0.8}>
          <LinearGradient
            start={{x: 0.4, y: 0.5}}
            end={{x: 0.7, y: 0}}
            colors={['#53A9DA', '#71C6D9']}
            style={style.linearGradient}>
            <Text style={style.w3}>Submit</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default ForgetPasswordfile;
