import React, { useState } from 'react';
import axios from 'axios';
import {
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import style from './LoginScreenStyle';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import Color from '../../Theme/Color';
import icons from '../../Assest/icons';

const LoginScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    let valid = true;

    // Validate name
    if (!name.trim()) {
      setNameError('Name is required');
      valid = false;
    } else {
      setNameError('');
    }

    // Validate password
    if (!password.trim()) {
      setPasswordError('Password is required');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (valid) {
      // navigation.navigate('AppStack');
      const cridential = {
        name: name,
        password: password
      }
      // console.log(" cridential:", cridential);
      axios.post("http://192.168.100.3:3000/api/login", cridential)
        .then(response => {
          // console.log(" Success:", response.data);
          navigation.navigate('AppStack');
        })
        .catch(error => {
          console.log("Error:", error.message); // e.g. Network Error
          setNameError("invalid cridential")
          setPasswordError("invalid cridential")


        });
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <View style={style.Contanir}>
      <ScrollView>
        <View style={style.logo}>
          <Image source={icons.Tourists} style={style.logoimage} />
        </View>
        <View style={style.mainView}>
          <View style={style.loginView}>
            <Text style={style.loginStyle}>Log In</Text>
          </View>
          <View style={{ marginTop: 24 }}></View>
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.user} style={style.s12} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Username"
              value={name}
              onChangeText={text => setName(text)}
            />
          </View>
          <Text style={[style.errorText, { color: 'red' }]}>{nameError}</Text>
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.lock} style={{ height: 26, width: 26 }} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Password"
              value={password}
              secureTextEntry={!showPassword}
              onChangeText={text => setPassword(text)}
            />
            <TouchableOpacity onPress={toggleShowPassword}>
              <View style={style.iconStyle2}>
                <Feather
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={24}
                // color={showPassword ? Color.primary : Color.button}
                />
              </View>
            </TouchableOpacity>
          </View>
          <Text style={[style.errorText, { color: 'red' }]}>{passwordError}</Text>
          <View style={{ width: '100%', flexDirection: 'row' }}>
            <View style={{ width: '50%' }}>{/* <Text>T&C</Text> */}</View>
            <TouchableOpacity
              style={{ width: '50%', alignItems: 'flex-end' }}
              onPress={() => navigation.navigate('ForgetPasswordfile')}>
              <Text
                style={{ fontSize: 14, fontWeight: '400', color: Color.black }}>
                Forget Password
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={handleLogin} activeOpacity={0.8}>
            <LinearGradient
              start={{ x: 0.4, y: 0.5 }}
              end={{ x: 0.7, y: 0 }}
              colors={['#53A9DA', '#71C6D9']}
              style={style.linearGradient123}>
              <Text style={style.w3}>Log In</Text>
            </LinearGradient>
          </TouchableOpacity>
          <View style={style.w33}>
            <Text style={style.w22}>
              _______________ Or continue with _______________
            </Text>
          </View>

          <View style={style.w4}>
            <TouchableOpacity>
              <Image
                source={require('../../Assest/Images/facebook.png')}
                style={style.w5}
              />
            </TouchableOpacity>
            <TouchableOpacity style={style.w6} onPress={() => navigation.navigate('AppStack')}>
              <Image
                source={require('../../Assest/Images/twiter.png')}
                style={style.w5}
              />
            </TouchableOpacity>
            <TouchableOpacity style={style.w6}>
              <Image
                source={require('../../Assest/Images/Google.png')}
                style={style.w5}
              />
            </TouchableOpacity>
          </View>
          <View style={style.w7}>
            <View>
              <Text style={style.w8}>Don’t Have An Account</Text>
            </View>
            <TouchableOpacity
              style={{ marginLeft: 4 }}
              onPress={() => navigation.navigate('SignupScreen')}>
              <Text style={style.w9}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;
