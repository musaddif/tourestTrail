import React, {useState} from 'react';
import {
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import style from './LoginScreenStyle';
import Feather from 'react-native-vector-icons/Feather';
import Color from '../../Theme/Color';

const LoginScreen = ({navigation}) => {
  const [name, setName] = useState('');
  const [pasword, setpasword] = useState('');
  const [valid, setValid] = useState(false);

  const show = () => {
    Alert.alert('Show Name: ', name);
  };
  return (
    <View style={style.Contanir}>
      <View
        style={{
          height: 90,
          width: '20%',
          backgroundColor: '#01B2B2',
          borderBottomEndRadius: 80,
        }}></View>
      <View style={style.ImageView}>
        <Image source={require('../../Assest/Images/login.jpg')} />
      </View>
      <View style={style.mainView}>
        <View style={style.loginView}>
          <Text style={style.loginStyle}>Log In</Text>
        </View>
        <View style={style.inputContainer}>
          <View style={style.iconStyle}>
            <Feather name="user" size={24} />
          </View>
          <TextInput
            style={style.inputStyle}
            placeholder="Name"
            value={name}
            color="black"
            keyboardType="email-address"
            onChangeText={text => setName(text)}
          />
        </View>
        <View style={style.inputContainer}>
          <View style={style.iconStyle}>
            <Feather name="lock" size={24} />
          </View>
          <TextInput
            style={style.inputStyle}
            // editable={editable}
            placeholder="Password"
            value={pasword}
            color="black"
            keyboardType="email-address"
            secureTextEntry={true}
            // mode="outlined"
            onChangeText={text1 => setpasword(text1)}
            // autoComplete="off"
            // autoCorrect={false}
          />
        </View>
        {/* <View>
          <TouchableOpacity onPress={() => show()}>
            <Text>Button</Text>
          </TouchableOpacity>
        </View> */}
        <View style={{alignItems: 'center', marginTop: 30}}>
          <TouchableOpacity style={style.view2}>
            <Text style={{fontSize: 16, color: 'white', fontWeight: '500'}}>
              Log In
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            height: 50,

            marginTop: 32,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <TouchableOpacity>
            <Image
              source={require('../../Assest/Images/facebook.png')}
              style={{width: 24, height: 24}}
            />
          </TouchableOpacity>
          <TouchableOpacity style={{marginLeft: 16}}>
            <Image
              source={require('../../Assest/Images/twiter.png')}
              style={{width: 24, height: 24}}
            />
          </TouchableOpacity>
          <TouchableOpacity style={{marginLeft: 16}}>
            <Image
              source={require('../../Assest/Images/Google.png')}
              style={{width: 24, height: 24}}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 105,
          }}>
          <View>
            <Text style={{fontSize: 16, color: 'black', fontWeight: '500'}}>
              Don’t Have An Accoun
            </Text>
          </View>
          <TouchableOpacity
            style={{marginLeft: 4}}
            onPress={() => navigation.navigate('SignupScreen')}>
            <Text style={{color: '#4361EE', fontSize: 16, fontWeight: '500'}}>
              Sign Un
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default LoginScreen;
