import {StyleSheet} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';

export default StyleSheet.create({
  avatarStyle: {borderRadius: 100, height: 60, width: 60},
  avatarView: {flexDirection: 'row', marginTop: 80},
  bottomDrawerSection: {
    borderTopColor: Colors.primary,
    borderTopWidth: 1,
    marginBottom: 15,
  },
  caption: {
    fontFamily: 'Raleway-Regular',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 14,
    marginLeft: 15,
  },
  drawer: {
    backgroundColor: Colors.white,
    flex: 1,
  },

  drawerContent: {
    flex: 1,
  },
  drawerFirstView: {
    flex: 1,
  },
  drawerIcon: {height: 20, marginRight: 10, width: 20},
  drawerSecondView: {
    marginLeft: 10,
    marginTop: 20,
  },
  drawerSection: {
    marginTop: 15,
  },
  drawerText: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    marginLeft: 30,
  },

  drawerThirdView: {
    flexDirection: 'column',
    marginLeft: 15,
  },
  firstView: {alignItems: 'center', flexDirection: 'row'},
  header: {
    backgroundColor: Colors.white,
  },
  headerPrimary: {
    backgroundColor: Colors.primary,
  },
  headerRightImage: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    marginVertical: 10,
  },
  headerText: {
    color: Colors.primary,
    fontFamily: 'Rubik-Regular',
    fontSize: 20,
    fontWeight: '600',
    justifyContent: 'flex-start',
  },
  headerTextPrimary: {
    fontFamily: 'Raleway-Regular',
    fontSize: 18,
    fontWeight: '600',
    justifyContent: 'flex-start',
  },
  headerTextUsers: {
    color: Colors.primary,
    fontFamily: 'Rubik-Regular"',
    fontSize: 24,
    fontWeight: '600',
    justifyContent: 'flex-start',
  },
  headerTitle: {
    alignSelf: 'center',
    flexGrow: 1,
    textAlign: 'center',
  },
  iconLogout: {flexDirection: 'row'},
  iconStyle: {
    color: Colors.black,
    marginLeft: 8,
  },
  image: {height: 25, width: 25},
  image2: {height: 20, tintColor: Colors.primary, width: 20},
  imageRight: {height: 60, marginTop: 10, width: 60},

  logout: {
    marginLeft: 20,
  },
  nameText: {color: Colors.primary, fontSize: 16, fontWeight: '600'},
  paragraph: {
    fontWeight: 'bold',
    marginRight: 3,
  },
  preference: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  rightTouchableImage: {
    backgroundColor: Colors.googleColor,
    borderRadius: 15,
    marginVertical: 10,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 20,
  },
  secondView: {alignSelf: 'flex-start', paddingLeft: 20, paddingRight: 10},
  section: {
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 15,
  },
  stackImage: {height: 20, marginRight: 10, width: 20},
  stackImageBack: {
    height: 30,
    marginRight: 10,
    transform: [{rotate: '180deg'}],
    width: 30,
  },
  tabAboveView: {backgroundColor: Colors.background, flex: 1, marginTop: 60},
  tabCard: {
    // alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Colors.white,
    borderRadius: 20,
    // flex: 1,
    height: 100,
    justifyContent: 'center',
    position: 'absolute',
    width: '90%',
  },
  tabCardView: {
    height: 50,
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabColor: {
    color: Colors.primary,
  },
  tabHeight: {
    marginBottom: 16,
  },
  tabMainView: {flex: 1, backgroundColor: Colors.background},
  title: {
    color: Colors.text,
    fontFamily: 'Radley-Regular',
    fontSize: 20,
    fontWeight: '400',
    height: 25,
    marginLeft: 15,
    marginTop: 5,
  },
  userInfoSection: {
    flexDirection: 'column',
    paddingBottom: 10,
    paddingLeft: 20,
  },
});
