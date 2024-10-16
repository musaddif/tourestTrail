import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
} from 'react-native';

const AboutUsScreen = () => {
  const openYouTubeChannel = () => {
    Linking.openURL('https://youtube.com/@talenttubepak?si=6RGr6Wc9bhqFXJhA');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.header}>About Us</Text>

        <Text style={styles.text}>Name: Javed Iqbal</Text>
        <Text style={styles.text}>Phone Number: 03075373131</Text>
        <Text style={styles.text}>Email: Javed619iqbal@gmail.com</Text>

        <TouchableOpacity
          onPress={openYouTubeChannel}
          style={styles.linkButton}>
          <Text style={styles.linkText}>Visit My YouTube Channel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: 'white',
    padding: 20,
  },
  infoContainer: {
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginVertical: 5,
  },
  linkButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#0066cc',
    borderRadius: 5,
  },
  linkText: {
    color: '#ffffff',
    fontSize: 18,
  },
});

export default AboutUsScreen;
