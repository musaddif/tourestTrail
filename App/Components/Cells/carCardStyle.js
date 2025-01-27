import {StyleSheet, Dimensions, Platform} from 'react-native';
import Colors from '../../Theme/Color';

export default StyleSheet.create({
  mainContainer: {flex: 1, backgroundColor: Colors.white},
  mainContainer2: {marginLeft: 16, marginRight: 16},
  s1: {
    height: 145,
    elevation: 3,
    borderWidth: 0.5,
    borderRadius: 16,
    borderColor: Colors.white,
    backgroundColor: Colors.white,
    marginTop: 12,
  },
  s2: {width: '100%', flexDirection: 'row'},
  s3: {width: '35%', height: 127, marginTop: 7, marginLeft: 7},
  s4: {height: '100%', width: '100%', borderRadius: 12},
  s5: {width: '55%', height: 30, marginLeft: 8, marginTop: 5},
  s6: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.black,
    marginTop: 8,
  },
  s7: {flexDirection: 'row'},
  s8: {width: '15%', height: 20, marginTop: 5},
  s9: {width: '85%', height: 20, marginTop: 5},
  s10: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.black,
  },
  s11: {flexDirection: 'row', width: '100%'},
  s12: {flexDirection: 'row'},
  star222: {height: 13, width: 12, tintColor: Colors.secondary},
  loc12: {height: 22, width: 22, tintColor: Colors.secondary},
  s13: {
    width: '15%',
    height: 20,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  s14: {width: '85%', height: 20, marginTop: 8},
  s15: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.black,
  },
  s16: {
    backgroundColor: Colors.button,
    alignItems: 'center',
    width: '46%',
    height: 32,
    

    justifyContent: 'center',
    borderRadius: 8,
    marginLeft: '60%',
    position: 'absolute',
    marginTop: 10,
  },
  s17: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.white,
  },
  s18: {width: '35%', flexDirection: 'column'},
  BooknowContanir:{flexDirection:"row",width:"100%"},
  s19: {
    width: '100%',
    height: 25,
    marginTop: 1,
    justifyContent: 'center',
  
  },
  s20: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.secondary,
  },
  s21: {
    width: '85%',
    justifyContent: 'center',
  },
  s22: {fontSize: 12, fontWeight: '400'},
  s33:{width:'70%',alignItems:'flex-end',justifyContent:'flex-end'},
  s34:{backgroundColor:Colors.button,width: '65%', height: 32,borderRadius:8,justifyContent:'center',alignItems:'center'},
  s35:{fontSize:14,fontWeight:'500',color:Colors.white},
});
