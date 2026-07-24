import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ImagePicker from 'react-native-image-crop-picker';
import styles from './AddResistrationStyle'; 
import style from '../Auth/LoginScreenStyle';

const AddWorkshopScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    workshopName: '',
    ownerName: '',
    email: '',
    phone: '',
    registrationNumber: '',
    city: '',
    address: '',
    services: '',
    operatingHours: { start: '', end: '' },
    mapUrl: '',
    description: '',
  });

  const [workshopImages, setWorkshopImages] = useState([]);
  const [licenseImages, setLicenseImages] = useState([]);
  const [documentImageUri, setDocumentImageUri] = useState(null); // State for document image
  const [imageUri, setImageUri] = useState(null); // State for workshop image

  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    const {
      workshopName,
      ownerName,
      email,
      phone,
      registrationNumber,
      city,
      address,
      services,
      mapUrl,
    } = form;

    if (
      !workshopName ||
      !ownerName ||
      !email ||
      !phone ||
      !registrationNumber ||
      !city ||
      !address ||
      !services ||
      !mapUrl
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

    Alert.alert('Success', 'Workshop Registered Successfully!');
    navigation.goBack(); // Navigate back to the previous screen
  };

  const handleImagePicker = (type, setImages) => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        {
          text: 'Camera',
          onPress: () => {
            ImagePicker.openCamera({
              width: 300,
              height: 400,
              cropping: true,
            }).then((image) => {
              setImages((prev) => [...prev, image.path]);
            });
          },
        },
        {
          text: 'Gallery',
          onPress: () => {
            ImagePicker.openPicker({
              multiple: true,
              width: 300,
              height: 400,
              cropping: true,
            }).then((images) => {
              const paths = images.map((img) => img.path);
              setImages((prev) => [...prev, ...paths]);
            });
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  return (
    <View  style={styles.container}>
      <ScrollView>
        <Text style={styles.label}>Workshop Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Workshop Name"
          value={form.workshopName}
          onChangeText={(text) => handleInputChange('workshopName', text)}
        />
{/* 
        <Text style={styles.label}>Owner's Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Owner's Name"
          value={form.ownerName}
          onChangeText={(text) => handleInputChange('ownerName', text)}
        /> */}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Email"
          value={form.email}
          keyboardType="email-address"
          onChangeText={(text) => handleInputChange('email', text)}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Phone Number"
          value={form.phone}
          keyboardType="numeric"
          onChangeText={(text) => handleInputChange('phone', text)}
        />
{/* 
        <Text style={styles.label}>Registration Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Registration Number"
          value={form.registrationNumber}
          onChangeText={(text) => handleInputChange('registrationNumber', text)}
        /> */}
{/* 
        <Text style={styles.label}>City</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter City"
          value={form.city}
          onChangeText={(text) => handleInputChange('city', text)}
        /> */}

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Address"
          value={form.address}
          onChangeText={(text) => handleInputChange('address', text)}
        />

        <Text style={styles.label}>Services Offered</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Engine Repair, Wheel Alignment"
          value={form.services}
          onChangeText={(text) => handleInputChange('services', text)}
        />

        <Text style={styles.label}>Operating Hours</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Start Time"
            value={form.operatingHours.start}
            onChangeText={(text) =>
              handleInputChange('operatingHours', { ...form.operatingHours, start: text })
            }
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="End Time"
            value={form.operatingHours.end}
            onChangeText={(text) =>
              handleInputChange('operatingHours', { ...form.operatingHours, end: text })
            }
          />
        </View>

        <Text style={styles.label}>Map URL</Text>
        <TextInput
          style={styles.input}
          placeholder="Paste Google Map Link"
          value={form.mapUrl}
          onChangeText={(text) => handleInputChange('mapUrl', text)}
        />

        <Text style={styles.label}>Workshop Description</Text>
        <TextInput
          style={styles.input}
          placeholder="Describe your workshop"
          value={form.description}
          onChangeText={(text) => handleInputChange('description', text)}
          multiline
        />

        <Text style={styles.label}>Upload Workshop Images</Text>
        <View style={styles.imagePicker}>
          <TouchableOpacity onPress={() => handleImagePicker('workshop', setWorkshopImages)} style={styles.imagePickerButton}>
            <Text style={{ margin: 2 }}>+ Add Image</Text>
          </TouchableOpacity>
          {workshopImages.length > 0 &&
            workshopImages.map((uri, index) => (
              <Image key={index} source={{ uri }} style={styles.image} />
            ))}
        </View>

        {/* <Text style={styles.title}>Upload License Images</Text>
        <View style={styles.imagePicker}>
          <TouchableOpacity onPress={() => handleImagePicker('license', setLicenseImages)} style={styles.imagePickerButton}>
            <Text style={{ margin: 2 }}>+ Add License Image</Text>
          </TouchableOpacity>
          {licenseImages.length > 0 &&
            licenseImages.map((uri, index) => (
              <Image key={index} source={{ uri }} style={styles.image} />
            ))}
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

export default AddWorkshopScreen;
