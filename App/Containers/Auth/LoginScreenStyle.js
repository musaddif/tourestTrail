import {StyleSheet, Dimensions, Platform} from 'react-native';
import {Metrics, Fonts, Colors} from 'App/Theme';

export default StyleSheet.create({
  Contanir: {flex: 1, backgroundColor: 'white'},
  ImageView: {height: 150, justifyContent: 'center', alignItems: 'center'},
  loginStyle: {fontSize: 28, fontWeight: '800', color: 'black'},
  loginView: {marginTop: '5%'},
  mainView: {marginLeft: '5%', marginRight: '4%', width: '91%'},
  inputStyle: {
    //fontFamily: 'Radley-Regular',
    fontSize: 16,
    paddingLeft: 2,
    width: '80%',
  },
  inputContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 2,
    flexDirection: 'row',
    height: 48,

    marginBottom: 10,
    marginTop: 30,
    width: '100%',
  },
  iconStyle: {
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
    width: '15%',
  },
  view2: {
    backgroundColor: '#01B2B2',
    height: 40,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
});
