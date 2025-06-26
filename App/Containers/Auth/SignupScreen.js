import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import style from './LoginScreenStyle';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import Color from '../../Theme/Color';
import icons from '../../Assest/icons';
// import LoginScreen from "../Auth/LoginScreen"
import axios from 'axios';

const SignUpScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [nameError, setNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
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

    // Validate email
    if (!email.trim()) {
      setEmailError('Email is required');
      valid = false;
    } else {
      setPasswordError('');
    }
    // Validate phone number
    if (!phone.trim()) {
      setPhoneError('Phone Number is required');
      valid = false;
    } else {
      setPhoneError('');
    }

    if (valid) {
      // navigation.navigate('AppStack');
      const formData = {
        name: name,
        password: password,
        email: email,
        phone: phone
      }
      // console.log(formData)
      axios.post("http://192.168.100.3:3000/api/insert", formData)
        .then(response => {
          // console.log(" Success:", response.data);
          navigation.navigate('AppStack');

        })
        .catch(error => {
          console.log("❌ Error:", error.message); // e.g. Network Error
        });

    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Color.white, width: '100%' }}>
      <ScrollView>
      
        <View style={style.logo}>
          <Image source={icons.Tourists} style={style.logoimage} />
        </View>
        <View style={style.signuppage}>
          <View style={style.loginView}>
            <Text style={style.loginStyle}>Sign Up</Text>
          </View>
          <View style={{ marginTop: 24 }}></View>
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.user} style={{ height: 24, width: 24 }} />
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
              <Image source={icons.lock} style={{ height: 24, width: 24 }} />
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
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.mailinbox} style={{ height: 24, width: 24 }} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Email"
              value={email}
              onChangeText={text => setEmail(text)}
            />
          </View>
          <Text style={[style.errorText, { color: 'red' }]}>{emailError}</Text>
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.telephone} style={{ height: 24, width: 24 }} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Phone"
              value={phone}
              onChangeText={text => setPhone(text)}
            />
          </View>
          <Text style={[style.errorText, { color: 'red' }]}>{phoneError}</Text>

          <TouchableOpacity onPress={handleLogin} activeOpacity={0.8}>
            <LinearGradient
              start={{ x: 0.4, y: 0.5 }}
              end={{ x: 0.7, y: 0 }}
              colors={['#53A9DA', '#71C6D9']}
              style={style.linearGradient}>
              <Text style={style.w3}>Continue</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SignUpScreen;
