import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {registerUser} from '../../../RTK/authThunk/authThunk';
import style from './LoginScreenStyle';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import Color from '../../Theme/Color';
import icons from '../../Assest/icons';

const SignUpScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const {loading} = useSelector(state => state.auth);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Tourist'); // Default to 'Tourist'

  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = () => {
    let valid = true;

    // Validate full name
    if (!fullName.trim()) {
      setFullNameError('Full Name is required');
      valid = false;
    } else {
      setFullNameError('');
    }

    // Validate email
    if (!email.trim()) {
      setEmailError('Email is required');
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Invalid email format');
      valid = false;
    } else {
      setEmailError('');
    }

    // Validate phone number
    if (!phone.trim()) {
      setPhoneError('Phone Number is required');
      valid = false;
    } else {
      setPhoneError('');
    }

    // Validate password
    if (!password.trim()) {
      setPasswordError('Password is required');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      valid = false;
    } else {
      setPasswordError('');
    }

    // Validate confirm password
    if (!confirmPassword.trim()) {
      setConfirmPasswordError('Confirm Password is required');
      valid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      valid = false;
    } else {
      setConfirmPasswordError('');
    }

    if (valid) {
      dispatch(
        registerUser({
          email: email.trim().toLowerCase(),
          password,
          fullName: fullName.trim(),
          phoneNumber: phone.trim(),
          role,
        }),
      )
        .unwrap()
        .then(() => {
          Alert.alert('Success', 'Registration successful!');
          navigation.reset({
            index: 0,
            routes: [{name: 'AppStack'}],
          });
        })
        .catch(error => {
          Alert.alert('Registration Error', error);
        });
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const toggleShowConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  return (
    <View style={{flex: 1, backgroundColor: Color.white, width: '100%'}}>
      <ScrollView>
        <View style={style.logo}>
          <Image source={icons.Tourists} style={style.logoimage} />
        </View>
        <View style={style.signuppage}>
          <View style={style.loginView}>
            <Text style={style.loginStyle}>Sign Up</Text>
          </View>
          <View style={{marginTop: 24}} />

          {/* Full Name */}
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.user} style={{height: 24, width: 24}} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Full Name"
              value={fullName}
              onChangeText={text => setFullName(text)}
            />
          </View>
          <Text style={[style.errorText, {color: 'red'}]}>{fullNameError}</Text>

          {/* Email */}
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.mailinbox} style={{height: 24, width: 24}} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Email"
              value={email}
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={text => setEmail(text)}
            />
          </View>
          <Text style={[style.errorText, {color: 'red'}]}>{emailError}</Text>

          {/* Phone Number */}
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.telephone} style={{height: 24, width: 24}} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Phone Number"
              value={phone}
              keyboardType="phone-pad"
              onChangeText={text => setPhone(text)}
            />
          </View>
          <Text style={[style.errorText, {color: 'red'}]}>{phoneError}</Text>

          {/* Password */}
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.lock} style={{height: 24, width: 24}} />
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
                <Feather name={showPassword ? 'eye-off' : 'eye'} size={24} />
              </View>
            </TouchableOpacity>
          </View>
          <Text style={[style.errorText, {color: 'red'}]}>{passwordError}</Text>

          {/* Confirm Password */}
          <View style={style.inputContainer}>
            <View style={style.iconStyle}>
              <Image source={icons.lock} style={{height: 24, width: 24}} />
            </View>
            <TextInput
              style={style.inputStyle}
              placeholder="Confirm Password"
              value={confirmPassword}
              secureTextEntry={!showConfirmPassword}
              onChangeText={text => setConfirmPassword(text)}
            />
            <TouchableOpacity onPress={toggleShowConfirmPassword}>
              <View style={style.iconStyle2}>
                <Feather
                  name={showConfirmPassword ? 'eye-off' : 'eye'}
                  size={24}
                />
              </View>
            </TouchableOpacity>
          </View>
          <Text style={[style.errorText, {color: 'red'}]}>
            {confirmPasswordError}
          </Text>

          {/* Role Selection */}
          <View style={localStyles.roleContainer}>
            <Text style={localStyles.roleLabel}>Register As:</Text>
            <View style={localStyles.roleButtonRow}>
              <TouchableOpacity
                style={[
                  localStyles.roleButton,
                  role === 'Tourist' && localStyles.roleButtonActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setRole('Tourist')}>
                <Text
                  style={[
                    localStyles.roleButtonText,
                    role === 'Tourist' && localStyles.roleButtonTextActive,
                  ]}>
                  Tourist
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  localStyles.roleButton,
                  role === 'Local' && localStyles.roleButtonActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setRole('Local')}>
                <Text
                  style={[
                    localStyles.roleButtonText,
                    role === 'Local' && localStyles.roleButtonTextActive,
                  ]}>
                  Local
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSignUp}
            activeOpacity={0.8}
            disabled={loading}>
            <LinearGradient
              start={{x: 0.4, y: 0.5}}
              end={{x: 0.7, y: 0}}
              colors={['#53A9DA', '#71C6D9']}
              style={style.linearGradient}>
              {loading ? (
                <ActivityIndicator color={Color.white} />
              ) : (
                <Text style={style.w3}>Continue</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <View
            style={[style.w7, {justifyContent: 'center', marginBottom: 20}]}>
            <Text style={style.w8}>Already Have An Account?</Text>
            <TouchableOpacity
              style={{marginLeft: 4}}
              onPress={() => navigation.navigate('LoginScreen')}>
              <Text style={style.w9}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const localStyles = StyleSheet.create({
  roleContainer: {
    marginVertical: 12,
    width: '100%',
    paddingHorizontal: 5,
  },
  roleLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Color.black,
    marginBottom: 8,
  },
  roleButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  roleButton: {
    flex: 1,
    height: 48,
    borderWidth: 1.5,
    borderColor: '#71C6D9',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    backgroundColor: Color.white,
  },
  roleButtonActive: {
    backgroundColor: '#53A9DA',
    borderColor: '#53A9DA',
  },
  roleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#53A9DA',
  },
  roleButtonTextActive: {
    color: Color.white,
  },
});

export default SignUpScreen;
