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
      navigation.navigate('AppStack');
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <View style={style.Contanir}>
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
            placeholder="Username"
            value={name}
            onChangeText={text => setName(text)}
          />
        </View>
        <Text style={[style.errorText, {color: 'red'}]}>{nameError}</Text>
        <View style={style.inputContainer}>
          <View style={style.iconStyle}>
            <Feather name="lock" size={24} />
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
        <Text style={[style.errorText, {color: 'red'}]}>{passwordError}</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          style={style.view2}
          onPress={handleLogin}>
          <Text style={style.w3}>Log In</Text>
        </TouchableOpacity>
        <View style={style.w4}>
          <TouchableOpacity>
            <Image
              source={require('../../Assest/Images/facebook.png')}
              style={style.w5}
            />
          </TouchableOpacity>
          <TouchableOpacity style={style.w6}>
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
            style={{marginLeft: 4}}
            onPress={() => navigation.navigate('SignupScreen')}>
            <Text style={style.w9}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
