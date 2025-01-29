import {StyleSheet, Dimensions, Platform} from 'react-native';
import Color from '../../Theme/Color';

export default StyleSheet.create({
  
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
      },
    
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
      },
      label: {
        fontSize: 16,
        marginBottom: 5,
        color:'black',
        fontWeight:'500',
      },
      input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
        backgroundColor: '#fff',
      },
    
      buttonContainer: {
        marginTop: 20,
        marginBottom: 15,
      },
    
      imagePicker: {
        width: "100%",
        height: 300,
        borderRadius: 5,
        borderStyle: "dotted",
        borderWidth: 1,
      },
      image: {
        marginTop: 5,
        width: "98%",
        height: 250,
        // resizeMode: 'contain',
        alignSelf: "center",
        borderRadius: 5
    
      },
      imagePickerButton: {
        width: "30%",
        height: 30,
        borderRadius: 5,
        borderStyle: "dotted",
        borderWidth: 1,
        margin: 5
      },
      imagePickerButton2: {
        width: "40%",
        height: 30,
        borderRadius: 5,
        borderStyle: "dotted",
        borderWidth: 1,
        margin: 5
      }

});
