import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ImagePicker from 'react-native-image-crop-picker';
import style from '../Auth/LoginScreenStyle';
import styles from '../Drawer/AddResistrationStyle';

const AddRegistrationHotel = ({ navigation }) => {
  const [form, setForm] = useState({
    hotelname: '',
    email:'',
    cnicNumber: '',
    phone: '',
    city: '',
    price: '',
    location: '',
    description:'',
    mapUrl:'',
    highlights:'',
   
  });
  const [imageUri, setImageUri] = useState()
  const [documentImageUri, setDocumentImageUri] = useState()
  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    const { hotelname, email, phone, cnicNumber, city, price, location,highlights,description,mapUrl } = form;

    if (!hotelname || !email || !phone || !cnicNumber || !city || !price || !location || highlights ||description||mapUrl) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address!');
      return;
    }

    if (!/^\d{11}$/.test(phone)) {
      Alert.alert('Error', 'Phone number must be 11 digits!');
      return;
    }

    Alert.alert('Success', 'Hotel Registered Successfully!');
    navigation.goBack(); // Navigate back to the previous screen after submission
  };



  const handleCamera = async () => {

    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setImageUri(image.path)
    });

  };
  const handleGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true
    }).then(image => {
      setImageUri(image.path)
    });
  }

  const documentImageCamera = async () => {

    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setDocumentImageUri(image.path)
    });

  };
  const documentImageGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true
    }).then(image => {
      setDocumentImageUri(image.path)
    });
  }

  const handleImage = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress:handleCamera  },
        { text: 'Gallery', onPress:  handleGallery },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  }

  const handleDocumentImage = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: documentImageCamera },
        { text: 'Gallery', onPress: documentImageGallery },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView>
      <Text style={styles.label}>Hotel Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Hotel Name"
        value={form.driverName}
        onChangeText={text => handleInputChange('hotelname', text)}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        value={form.email}
        keyboardType="email-address"
        onChangeText={text => handleInputChange('email', text)}
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Phone Number"
        value={form.phone}
        keyboardType="numeric"
        onChangeText={text => handleInputChange('phone', text)}
      />
{/* 
      <Text style={styles.label}>CNIC Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter CNIC Number"
        value={form.vehicleName}
        onChangeText={text => handleInputChange('cnicNumber', text)}
      /> */}

      <Text style={styles.label}>Adress</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter city,like Orakzai"
        value={form.vehicleModel}
        onChangeText={text => handleInputChange('city', text)}
      />
{/* 
      <Text style={styles.label}>Price</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Price Per Night"
        value={form.vehicleNumber}
        onChangeText={text => handleInputChange('price', text)}
      /> */}

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Your Hotel location"
        value={form.licenseNumber}
        onChangeText={text => handleInputChange('location', text)}
      />
       {/* <Text style={styles.label}>Highlights</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter highlights, like Security Gurad, Parking,etc"
        value={form.licenseNumber}
        onChangeText={text => handleInputChange('highlights', text)}
      /> */}
        <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="Write Description"
        value={form.licenseNumber}
        onChangeText={text => handleInputChange('description', text)}
      />
         <Text style={styles.label}>Map Url</Text>
      <TextInput
        style={styles.input}
        placeholder="Past MapUrl"
        value={form.licenseNumber}
        onChangeText={text => handleInputChange('mapUrl', text)}
      />

    {/* <Text style={{ ...styles.title, fontSize: 20, textAlign: "left" }}>Upload Hotel Documents,with CNIC</Text>
      <View style={styles.imagePicker}>
        <TouchableOpacity onPress={handleDocumentImage} style={styles.imagePickerButton}>
          <Text style={{ margin: 2 }}>+ Add image</Text>

        </TouchableOpacity>
        {imageUri && (
          <Image source={{ uri: documentImageUri }} style={styles.image} />
        )}
      </View> */}
      <Text style={{ ...styles.title, fontSize: 20, textAlign: "left" }}>Upload Hotel Images</Text>
      <View style={styles.imagePicker}>
        <TouchableOpacity onPress={handleDocumentImage} style={styles.imagePickerButton}>
          <Text style={{ margin: 2 }}>+ Add image</Text>

        </TouchableOpacity>
        {imageUri && (
          <Image source={{ uri: documentImageUri }} style={styles.image} />
        )}
      </View>
      

      </ScrollView>
     
      <TouchableOpacity activeOpacity={0.8} onPress={handleSubmit}>
                <LinearGradient
                  start={{ x: 0.4, y: 0.5 }}
                  end={{ x: 0.7, y: 0 }}
                  colors={['#53A9DA', '#71C6D9']}
                  style={style.linearGradient1234}>
                  <Text style={style.w3}>Register</Text>
                </LinearGradient>
              </TouchableOpacity>
    </View>
  );
};



export default AddRegistrationHotel;
