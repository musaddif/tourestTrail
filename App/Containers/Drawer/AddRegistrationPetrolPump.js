import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ImagePicker from 'react-native-image-crop-picker';
import style from '../Auth/LoginScreenStyle';
import styles from '../Drawer/AddResistrationStyle';

const AddRegistrationPetrolPump = ({ navigation }) => {
  const [form, setForm] = useState({
    petrolPumpName: '',
    email: '',
    phone: '',
    registrationNumber: '',
    city: '',
    address: '',
    description: '',
    mapUrl: '',
    services: '',
    startingTime: '',
    endingTime: '',
  });

  const [imageUri, setImageUri] = useState();
  const [documentImageUri, setDocumentImageUri] = useState();

  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    const {
      petrolPumpName,
      email,
      phone,
      registrationNumber,
      city,
      address,
      services,
      description,
      mapUrl,
      startingTime,
      endingTime,
    } = form;

    if (
      !petrolPumpName ||
      !email ||
      !phone ||
      !registrationNumber ||
      !city ||
      !address ||
      !services ||
      !description ||
      !mapUrl ||
      !startingTime ||
      !endingTime
    ) {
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

    Alert.alert('Success', 'Petrol Pump Registered Successfully!');
    navigation.goBack(); // Navigate back to the previous screen after submission
  };

  const handleCamera = async () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setImageUri(image.path);
    });
  };

  const handleGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setImageUri(image.path);
    });
  };

  const documentImageCamera = async () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setDocumentImageUri(image.path);
    });
  };

  const documentImageGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setDocumentImageUri(image.path);
    });
  };

  const handleImage = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: handleCamera },
        { text: 'Gallery', onPress: handleGallery },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleDocumentImage = () => {
    Alert.alert(
      'Select Document Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: documentImageCamera },
        { text: 'Gallery', onPress: documentImageGallery },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.label}>Petrol Pump Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Petrol Pump Name"
          value={form.petrolPumpName}
          onChangeText={text => handleInputChange('petrolPumpName', text)}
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
        <Text style={styles.label}>Registration Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Registration Number"
          value={form.registrationNumber}
          onChangeText={text => handleInputChange('registrationNumber', text)}
        /> 

        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter City"
          value={form.city}
          onChangeText={text => handleInputChange('city', text)}
        />*/}

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Address"
          value={form.address}
          onChangeText={text => handleInputChange('address', text)}
        />

        {/* <Text style={styles.label}>Services</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Services (e.g., Petrol, Diesel)"
          value={form.services}
          onChangeText={text => handleInputChange('services', text)}
        /> */}

        {/* <Text style={styles.label}>Timing</Text>
        <View style={{ flexDirection: 'row' }}>
          <TextInput
            style={{ ...styles.input, width: '46%', marginRight: 8 }}
            placeholder="Start Time"
            value={form.startingTime}
            onChangeText={text => handleInputChange('startingTime', text)}
          />
          <TextInput
            style={{ ...styles.input, width: '46%', marginLeft: 8 }}
            placeholder="End Time"
            value={form.endingTime}
            onChangeText={text => handleInputChange('endingTime', text)}
          />
        </View> */}

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Description"
          value={form.description}
          onChangeText={text => handleInputChange('description', text)}
        />

        <Text style={styles.label}>Map URL</Text>
        <TextInput
          style={styles.input}
          placeholder="Paste Map URL"
          value={form.mapUrl}
          onChangeText={text => handleInputChange('mapUrl', text)}
        />

        <Text style={styles.title}>Upload Pump Images</Text>
        <View style={styles.imagePicker}>
          <TouchableOpacity onPress={handleImage} style={styles.imagePickerButton}>
            <Text style={{ margin: 2 }}>+ Add Image</Text>
          </TouchableOpacity>
          {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
        </View>

        {/* <Text style={styles.title}>Upload Documents</Text>
        <View style={styles.imagePicker}>
          <TouchableOpacity onPress={handleDocumentImage} style={styles.imagePickerButton}>
            <Text style={{ margin: 2 }}>+ Add Document</Text>
          </TouchableOpacity>
          {documentImageUri && (
            <Image source={{ uri: documentImageUri }} style={styles.image} />
          )}
        </View> */}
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

export default AddRegistrationPetrolPump;
