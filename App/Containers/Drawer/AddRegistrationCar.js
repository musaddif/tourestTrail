import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';

const AddRegistrationCar = ({ navigation }) => {
  const [form, setForm] = useState({
    driverName: '',
    email: '',
    phone: '',
    vehicleName: '',
    vehicleModel: '',
    vehicleNumber: '',
    licenseNumber: '',
  });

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

    Alert.alert('Success', 'Vehicle Registered Successfully!');
    navigation.goBack(); // Navigate back to the previous screen after submission
  };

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

      <Text style={styles.label}>Vehicle Model</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Vehicle Model"
        value={form.vehicleModel}
        onChangeText={text => handleInputChange('vehicleModel', text)}
      />

      <Text style={styles.label}>Vehicle Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Vehicle Number"
        value={form.vehicleNumber}
        onChangeText={text => handleInputChange('vehicleNumber', text)}
      />

      <Text style={styles.label}>License Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter License Number"
        value={form.licenseNumber}
        onChangeText={text => handleInputChange('licenseNumber', text)}
      />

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
  },
});

export default AddRegistrationCar;
