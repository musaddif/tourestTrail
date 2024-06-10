import {StyleSheet, Dimensions, Platform} from 'react-native';
import Colors from '../../Theme/Color';

export default StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: Colors.white,
  },
  image: {height: 40, width: 40, borderRadius: 50},
  view: {
    justifyContent: 'center',

    width: '65%',
  },
  container2: {
    flexDirection: 'row',
    marginLeft: '4%',
    width: '96%',

    height: 70,
  },
  imageView: {width: '15%', marginTop: 24},
  textView1: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.black,
    marginTop: 24,
  },
  viewstyle: {
    width: '25%',
    backgroundColor: Colors.button,
    justifyContent: 'flex-end',
    opacity: 0.5,
    borderBottomLeftRadius: 60,
    // borderTopLeftRadius: 50,
  },

  view3: {
    width: 20,
    marginTop: 10,
    height: 39,
    backgroundColor: Colors.button,
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
    opacity: 0.5,
  },
  view4: {
    width: '90%',
    marginLeft: '5%',
    marginRight: '5%',
    //height: '12%',
    height: 100,

    paddingRight: 120,

    justifyContent: 'center',
  },
  text2: {fontSize: 24, color: Colors.black, fontWeight: '500'},
  view5: {
    backgroundColor: 'white',
    borderRadius: 24,
    elevation: 2,
    flexDirection: 'row',
    height: 48,
    marginLeft: 8,
    marginRight: 8,
  },
  touch2: {
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
    width: '15%',
  },
  text5: {
    fontSize: 16,
    paddingLeft: 2,
    width: '73%',
    paddingRight: 10,
  },
  touch22: {
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderColor: '#F1F1F1',
    height: 32,
    width: 32,
    borderRadius: 50,
    marginTop: 8,
  },
  touch3: {
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
  },
  v1: {
    backgroundColor: Colors.light,
    height: 40,
    width: 40,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mv: {flexDirection: 'column', borderRadius: 5, marginLeft: 16},
  v2: {width: 24, height: 24},
  v3: {width: 60, height: 40},
  v4: {fontSize: 16, fontWeight: '400', color: Colors.black, marginLeft: '5%'},
  mvm: {
    flexDirection: 'column',
    marginLeft: 30,
    borderRadius: 20,
  },
  v101: {height: 310, marginRight: 16},
  view42: {height: 90, justifyContent: 'center'},
  lastview: {
    height: 140,

    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  mview: {
    flexDirection: 'row',

    height: 90,
    alignItems: 'flex-end',

    justifyContent: 'center',
    width: '100%',
  },
  v6: {
    flexDirection: 'row',

    marginLeft: 24,
    marginRight: 24,
    height: 30,
  },
  v7: {width: '50%'},
  v8: {fontSize: 16, fontWeight: '600', color: Colors.black},
  v9: {
    width: '50%',

    alignItems: 'flex-end',
  },
  v10: {fontSize: 12, fontWeight: '600', color: Colors.secondary},
  v111: {
    marginLeft: 16,
    marginTop: 16,

    backgroundColor: Colors.white,
    height: 276,
    width: 205,
    //width: 205,
    borderRadius: 12,
    elevation: 4,
  },
  v11: {
    marginLeft: 8,
    marginTop: 16,

    backgroundColor: '#FFFFFF',
    height: 276,
    width: 205,
    //width: 205,
    borderRadius: 12,
    elevation: 2,
  },
  v12: {width: '100%', height: 208, borderRadius: 12},
  v13: {
    width: '100%',
    flexDirection: 'row',
    marginTop: 8,
    marginLeft: 8,
    height: 30,
  },
  v14: {width: '70%'},
  v15: {fontSize: 16, fontWeight: '600', color: Colors.black},
  v16: {
    width: '30%',
    backgroundColor: Colors.offlight,
    height: 40,
    width: 40,
    borderRadius: 50,
    marginTop: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  v18: {height: 24, width: 24},
  v19: {marginLeft: 8, flexDirection: 'row'},
  v20: {fontSize: 14, fontWeight: '400', color: Colors.black},
  v21: {
    backgroundColor: Colors.lavender,
    marginBottom: 15,
    marginLeft: '5%',
    marginRight: '5%',
    borderRadius: 10,
    alignItems: 'center',
    height: 50,

    justifyContent: 'center',
    flexDirection: 'row',
    width: '90%',
  },
  v22: {
    backgroundColor: Colors.blue,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
  v23: {
    marginLeft: '12%',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
});
