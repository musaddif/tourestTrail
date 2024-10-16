// styles.js
import {StyleSheet} from 'react-native';
import Color from '../../Theme/Color';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  inputContainer: {
    padding: 10,
  },
  reviewText: {
    color: Color.black,
  },
  input: {
    height: 100,
    borderColor: 'gray',
    borderWidth: 1,
    marginVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    textAlignVertical: 'top',
    color: Color.black,
  },
  ratingText: {
    color: Color.black,
  },
  submitButton: {
    backgroundColor: Color.button,
    height: 48,
    width: '92%',
    marginLeft: '4%',
    marginRight: '4%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 52,
  },
  submitButtonText: {
    fontSize: 14,
    color: Color.white,
    fontWeight: '500',
  },
  reviewListContainer: {
    flex: 1,
  },
  reviewHeaderText: {
    fontSize: 20,
    textAlign: 'center',
    marginVertical: 10,
    color: Color.black,
  },
  reviewItemContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    flexDirection: 'row',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
});
