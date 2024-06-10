import {StyleSheet, Dimensions, Platform} from 'react-native';
import {Metrics, Fonts, Colors} from 'App/Theme';
import Color from '../../Theme/Color';
export default StyleSheet.create({
  Contanir: {flex: 1, backgroundColor: 'white'},
  ImageView: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 55,
  },
  loginStyle: {
    fontSize: 28,
    color: 'black',
    fontWeight: '700',
    fontFamily: 'Poppins-ExtraLight',
  },
  loginView: {marginTop: '8%'},
  mainView: {marginLeft: '5%', marginRight: '4%', width: '91%', marginTop: 20},
  inputStyle: {
    //fontFamily: 'Radley-Regular',
    fontSize: 16,
    paddingLeft: 2,
    width: '75%',
    paddingRight: 20,
  },
  inputContainer: {
    backgroundColor: Color.white,
    borderRadius: 8,
    elevation: 4,
    flexDirection: 'row',
    height: 48,

    marginBottom: 10,
    marginTop: 10,
    width: '100%',
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '15%',
    height: '100%',
  },
  iconStyle2: {
    // backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  view2: {
    backgroundColor: Color.button,
    height: 40,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginTop: 20,
  },
  w1: {
    height: 90,
    width: '20%',
    backgroundColor: '#01B2B2',
    borderBottomEndRadius: 80,
  },
  w2: {alignItems: 'center', marginTop: 30},
  w3: {fontSize: 16, color: 'white', fontWeight: '500'},
  w4: {
    height: 50,

    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  w5: {width: 24, height: 24},
  w6: {marginLeft: 16},
  w7: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 105,
  },
  w8: {fontSize: 16, color: 'black', fontWeight: '500'},
  w9: {color: '#4361EE', fontSize: 16, fontWeight: '500'},
});
