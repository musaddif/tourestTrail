import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
  TextInput,
  ScrollView,
  Dimensions,
  Linking,
  FlatList,
  Alert,
} from 'react-native';
import Colors from '../../Theme/Color';
import UserCard from '../../Components/Cells/PlaceCard';
import Feather from 'react-native-vector-icons/Feather';
import Places from './TouristsTrail.json';
import styles from './HomeScreenStyle';
import icons from '../../Assest/icons';
import Share from 'react-native-share';
import AntDesign from 'react-native-vector-icons/AntDesign';

const windowHeight = Dimensions.get('window').height;

const HomeScreen = ({ navigation }) => {
  const { profile, user_auth } = useSelector((state) => state.auth);
  const displayName = profile?.full_name || user_auth?.email || 'User';

  const [name, setName] = useState('');

  // Show alert with name
  const show = () => {
    Alert.alert('Show Name:', name);
  };

  // Handle sharing functionality
  const myCustomShare = async () => {
    const shareOptions = {
      title: 'Tourists Trail!',
      message:
        'TalentTube Pak ... Click on the below link and Subscribe to our channel to watch all videos. Thanks!',
      url: 'https://www.youtube.com/@TalentTubePak',
      failOnCancel: false,
    };

    try {
      const ShareResponse = await Share.open(shareOptions);
      console.log('Share Response =>', ShareResponse);
      Alert.alert('Shared successfully', JSON.stringify(ShareResponse));
    } catch (error) {
      console.error('Error =>', error);
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Your existing content */}
        <View style={styles.container2}>
          <TouchableOpacity activeOpacity={0.8} style={styles.imageView}>
            <Image
              source={require('../../Assest/Images/bhai.jpeg')}
              style={styles.image}
            />
          </TouchableOpacity>
          <View style={styles.view}>
            <Text style={styles.textView1}>Hi, {displayName}</Text>
          </View>
        </View>

        {/* Search bar */}
        <View style={styles.view4}>
          <Text style={styles.text2}>Where do you want to go?</Text>
        </View>
        <View style={styles.view42}>
          <View style={styles.view5}>
            <TouchableOpacity style={styles.touch2}>
              <Feather name="search" size={24} />
            </TouchableOpacity>
            <TextInput
              style={styles.text5}
              placeholder="Search"
              value={name}
              color="black"
              keyboardType="email-address"
              onChangeText={text => setName(text)}
            />
            <TouchableOpacity style={styles.touch3}>
              <Feather name="mic" size={24} color={Colors.secondary} />
            </TouchableOpacity>
          </View>
        </View>
       

        {/* Navigation buttons */}
        <View style={styles.mview}>
          {[
            { label: 'Car', icon: icons.car, navigateTo: 'Cars' },
            { label: 'Hotel', icon: icons.hotel, navigateTo: 'Hotels' },
            { label: 'Hospital', icon: icons.hospital, navigateTo: 'Food' },
            { label: 'More', icon: require('../../Assest/Images/moree.png'), navigateTo: 'MoreScreen1' }
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.mvm}
              activeOpacity={0.7}
              onPress={() => navigation.navigate(item.navigateTo)}>
              <View style={styles.v1}>
                <Image source={item.icon} style={{ height: 28, width: 28 }} />
              </View>
              <View style={styles.v3}>
                <Text style={styles.v4}>{item.label}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular places section */}
        <View style={styles.v6}>
          <View style={styles.v7}>
            <Text style={styles.v8}>Popular Places</Text>
          </View>
          <TouchableOpacity
            style={styles.v9}
            onPress={() => navigation.navigate('SeeMore')}>
            <Text style={styles.v10}>See More</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.v101}>
          <FlatList
            showsHorizontalScrollIndicator={false}
            horizontal
            data={Places}
            renderItem={({ item }) => (
              <UserCard
                user={item}
                onPress={() => navigation.navigate('DetailPage', { item })}
              />
            )}
          />
        </View>

      </ScrollView>

      {/* FAB Button */}
      <TouchableOpacity
        style={fabStyles.fab}
        onPress={() => Linking.openURL('https://chat.openai.com/')}
      >

        <Image source={icons.robot} style={{ height: 30, width: 30 }} />
      </TouchableOpacity>

      {/* Footer navigation */}
      <View style={styles.lastview}>
        <View style={styles.v21}>
          {[
            { icon: icons.HomeIcon, navigateTo: 'HomeScreen' },
            { icon: icons.save11, navigateTo: 'SaveScreen' },
            { icon: icons.share, navigateTo: null, action: myCustomShare },
            { icon: icons.person, navigateTo: 'BioScreen' },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={item.action || (() => navigation.navigate(item.navigateTo))}
              activeOpacity={0.8}
              style={styles.v23}>
              <Image source={item.icon} style={styles.icon11} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

export default HomeScreen;

// FAB Styles
const fabStyles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    backgroundColor: '#D1D5DB', // AI Green (WhatsApp-like color)
    width: 50,
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
});
