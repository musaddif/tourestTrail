import {StyleSheet, Dimensions, Platform} from 'react-native';
import {Metrics, Fonts, Colors} from 'App/Theme';
import Color from '../../Theme/Color';
const {width, height} = Dimensions.get('window');
export default StyleSheet.create({
  v1: {marginLeft:24,marginTop:16},
  v2: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '400',
    color: Color.secondary,
  },
  v3: {marginTop: 12, flexDirection: 'row'},
  v4: {width: '80%'},
  headerImageContainer: {
    position: 'relative',
  },
  v5: {
    fontFamily: 'Poppins',
    fontWeight: '500',
    fontSize: 20,
    color: Color.black,
  },
  v6: {
    width: '10%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  v7: {
    width: '10%',
    justifyContent: 'center',
    marginLeft: 5,
  },
  v8: {
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 16,
    color: Color.black,
  },
  v9: {
    height: 49,
    width: '100%',
    marginTop: 16,
    flexDirection: 'row',
  },
  v10: {
    width: '70%',
    flexDirection: 'row',
  },
  v11: {width: '17%', height: 49},
  headerImage: {
    width: width,
    height: height * 0.4,
    resizeMode: 'cover',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  v12: {height: 32, width: 32, borderRadius: 50},
  headerButtonsContainer: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  v13: {
    width: '85%',
    flexDirection: 'column',
  },
  v14: {justifyContent: 'center', height: 25},
  v15: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'Poppins',
    color: Color.black,
  },
  v16: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  v17: {width: '15%', justifyContent: 'center'},
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  j01:{height: 24, width: 24},
  j02:{height: 28, width: 28},
  v18: {marginTop: 16, marginLeft: 40, flexDirection: 'row'},
  v19: {justifyContent: 'center'},
  v20: {
    fontFamily: 'Poppins',
    fontSize: 12,
    fontWeight: '400',
    color: Color.black,
    marginLeft: 8,
  },
  v21: {marginTop: 8, marginLeft: 74},
  v22: {
    color: Color.Green,
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '500',
  },
  v23: {
    backgroundColor: '#DBDBDB',
    borderWidth: 0.5,
    width: '100%',
    marginTop: 12,
  },
  headerButton: {
    padding: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 8,
  },
  pagination: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Color.white,
  },
  inactiveDot: {
    backgroundColor: Color.black,
  },

  v24: {margin: 16},
  v25: {height: 40, justifyContent: 'center', alignItems: 'center'},
  v26: {
    fontFamily: 'Poppins',
    fontSize: 16,
    fontWeight: '500',
    color: Color.black,
  },
  v27: {
    height: 122,
    width: '100%',
    marginTop: 16,
  },
  v28: {
    height: 61,
    width: '100%',
    flexDirection: 'row',
  },
  v29: {
    width: '30%',
    alignItems: 'center',
  },
  v30: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: '400',
    color: Color.black,
  },
  v31: {
    width: '40%',
    alignItems: 'center',
  },
  v32: {
    width: '30%',

    alignItems: 'center',
  },
  v33: {
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
  },
  v34: {
    marginTop: 26,
    flexDirection: 'row',
    width: '100%',
    height: 40,
  },
  v35: {
    width: '67%',

    justifyContent: 'center',
  },
  v36: {
    fontFamily: 'Poppins',
    fontSize: 24,
    fontWeight: '700',
    color: Color.black,
  },
  v37: {
    width: '30%',
    backgroundColor: '#0056A6',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  v38: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '600',
    color: Color.white,
  },
});
