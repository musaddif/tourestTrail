import React, { useState } from 'react';
import axios from 'axios';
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

import ImagePicker from 'react-native-image-crop-picker';



const AddRegistrationCar = ({ navigation }) => {
  const [form, setForm] = useState({
    driverName: '',
    email: '',
    phone: '',
    vehicleName: '',
    vehicleModel: '',
    vehicleNumber: '',
    licenseNumber: '',
    category: "",
    company: "",
    speed: "",
    seats: "",
    model: "",
    startingTime: "",
    endingTime: "",
    startingDay: "",
    endingDay: "",
  });
  const [imageUri, setImageUri] = useState()
  const [documentImageUri, setDocumentImageUri] = useState()
  const handleInputChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    const { driverName, email, phone, vehicleName, vehicleModel, vehicleNumber, licenseNumber } = form;

    if (!driverName || !email || !phone || !vehicleName || !vehicleModel || !vehicleNumber || !licenseNumber) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address!');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Alert.alert('Error', 'Phone number must be 10 digits!');
      return;
    }
 console.log("controls reach to the api call")
    
    const cridential = {
      DriverName: driverName,
      email:email,
      // phone,
       vehicalName:vehicleName,
      vehicalModel:vehicleModel,
      // // vehicleNumber, 
     licenceNumber:licenseNumber

    }
    // {DriverName,email,vehicalName,vehicalModel,licenceNumber,}
    console.log(" cridential:", cridential);
    axios.post("http://192.168.100.3:3000/api/addcar", cridential)
      .then(response => {
        console.log(" Success:", response.data);
        // navigation.navigate('AppStack');
      })
      .catch(error => {
        console.log("Error:", error.message); // e.g. Network Error
        // setNameError("invalid cridential")
        // setPasswordError("invalid cridential")


      });


    Alert.alert('Success', 'Vehicle Registered Successfully!');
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
        { text: 'Camera', onPress: handleCamera },
        { text: 'Gallery', onPress: handleGallery },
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
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Vehicle Registration Form</Text>

      <Text style={styles.label}>Driver Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Driver Name"
        value={form.driverName}
        onChangeText={text => handleInputChange('driverName', text)}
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

      <Text style={styles.label}>Vehicle Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Vehicle Name"
        value={form.vehicleName}
        onChangeText={text => handleInputChange('vehicleName', text)}
      />

      {/* <Text style={styles.label}>Vehicle Model</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Vehicle Model"
        value={form.vehicleModel}
        onChangeText={text => handleInputChange('vehicleModel', text)}
      /> */}

      {/* <Text style={styles.label}>Vehicle Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Vehicle Number"
        value={form.vehicleNumber}
        onChangeText={text => handleInputChange('vehicleNumber', text)}
      /> */}

      {/* <Text style={styles.label}>License Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter License Number"
        value={form.licenseNumber}
        onChangeText={text => handleInputChange('licenseNumber', text)}
      /> */}

      <Text style={{ ...styles.title, fontSize: 20, textAlign: "left" }}>upload Vehicle Image</Text>
      <View style={styles.imagePicker}>
        <TouchableOpacity onPress={handleImage} style={styles.imagePickerButton}>
          <Text style={{ margin: 2 }}>+ Add image</Text>

        </TouchableOpacity>
        {imageUri && (
          <Image source={{ uri: imageUri }} style={styles.image} />
        )}
      </View>

      {/* <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={form.category}
        onChangeText={text => handleInputChange('category', text)}
      />

      <Text style={styles.label}>Company</Text>
      <TextInput
        style={styles.input}
        placeholder="company"
        value={form.company}
        onChangeText={text => handleInputChange('company', text)}
      />
      <Text style={styles.label}>Speed</Text>
      <TextInput
        style={styles.input}
        placeholder="speed"
        value={form.speed}
        onChangeText={text => handleInputChange('speed', text)}
      /> */}

      {/* <Text style={styles.label}>Model</Text>
      <TextInput
        style={styles.input}
        placeholder="model"
        value={form.model}
        onChangeText={text => handleInputChange('model', text)}
      /> */}
      <Text style={styles.label}>Seats</Text>
      <TextInput
        style={styles.input}
        placeholder="seats"
        value={form.seats}
        onChangeText={text => handleInputChange('seats', text)}
      />

      <Text style={styles.label}>Timing</Text>
      <View style={{ flexDirection: "row", }}>
        <TextInput
          style={{ ...styles.input, width: "46%", marginRight: 8 }}
          placeholder="startingTime"
          value={form.startingTime}
          onChangeText={text => handleInputChange('startingTime', text)}
        />
        <TextInput
          style={{ ...styles.input, width: "46%", marginLeft: 8 }}
          placeholder="end Time"
          value={form.endingTime}
          onChangeText={text => handleInputChange('endingTime', text)}
        />
      </View>

      {/* <Text style={styles.label}>Days for Booking</Text>
      <View style={{ flexDirection: "row", }}>
        <TextInput
          style={{ ...styles.input, width: "46%", marginRight: 8 }}
          placeholder="start Day"
          value={form.startingDay}
          onChangeText={text => handleInputChange('startingDay', text)}
        />
        <TextInput
          style={{ ...styles.input, width: "46%", marginLeft: 8 }}
          placeholder="end Day"
          value={form.endDay}
          onChangeText={text => handleInputChange('endDay', text)}
        />
      </View> */}


      {/* <Text style={{ ...styles.title, fontSize: 20, textAlign: "left" }}>upload Vehicle Documents</Text>
      <View style={styles.imagePicker}>
        <TouchableOpacity onPress={handleDocumentImage} style={styles.imagePickerButton}>
          <Text style={{ margin: 2 }}>+ Add image</Text>

        </TouchableOpacity>
        {imageUri && (
          <Image source={{ uri: documentImageUri }} style={styles.image} />
        )}
      </View> */}

      <View style={styles.buttonContainer}>
        <Button title="Register" onPress={handleSubmit} />

      </View>


    </ScrollView>
  );
};

const styles = StyleSheet.create({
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
  }
});

export default AddRegistrationCar;
