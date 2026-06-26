// SplashScreen.js

import React, {useEffect} from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';
import {restoreSession} from '../../../RTK/authThunk/authThunk';
import Color from '../../Theme/Color';

const SplashScreen = ({navigation}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const startTime = Date.now();

    const checkSession = async () => {
      let isAuth = false;
      try {
        const resultAction = await dispatch(restoreSession());
        if (
          restoreSession.fulfilled.match(resultAction) &&
          resultAction.payload?.session
        ) {
          isAuth = true;
        }
      } catch (error) {
        isAuth = false;
      }

      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 2000 - elapsedTime);

      setTimeout(() => {
        if (isAuth) {
          navigation.replace('AppStack');
        } else {
          navigation.replace('AuthStack');
        }
      }, remainingTime);
    };

    checkSession();
  }, [dispatch, navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../Assest/Images/SplashScreenImage.png')} // Replace with the path to your image
        style={styles.logo}
        resizeMode="contain" // Adjust the resizeMode as needed
      />
      <View style={styles.tView}>
        <Text style={styles.text1}>Enjoy The Trip With Good Moments</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff', // Set your desired background color
  },
  tView: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  logo: {
    width: '100%', // Adjust the width and height according to your design
    height: '100%',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    borderBottomEndRadius: 50,
    marginBottom: 20,
    opacity: 0.5,
  },
  text1: {
    fontFamily: 'Pacifico',
    fontSize: 28,
    color: Color.white,
    fontWeight: '400',
  },
  text: {
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'Raleway-SemiBoldItalic',
    color: Color.black, // Set your desired text color
  },
});

export default SplashScreen;
