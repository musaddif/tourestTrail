import { StyleSheet } from 'react-native'
import { Colors } from 'App/Theme'

export default StyleSheet.create({
  alertView: {
    alignItems: 'center',
    backgroundColor: Colors.error,
    height: 30,
    justifyContent: 'center',
    zIndex: 1,
  },
  errorText: {
    color: Colors.white,
    fontFamily: 'Raleway-Regular',
    fontSize: 14,
    fontWeight: '600',
  },
})
