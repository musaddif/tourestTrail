import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Dimensions,
  StyleSheet,
  Text,
} from 'react-native';
import GoBackComponent from '../../Components/Cells/GoBackComponent';
import FavouriteTag from '../../Components/Cells/FavouriteTag';
import icons from '../../Assest/icons';
import styles from './HospitalDetailScreenStyle';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const RESCUE1122Screen = ({ navigation }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  // Hardcoded data for the hospital
  const data = {
    imageURLs: [
      'https://thqgojra.punjab.gov.pk/system/files/Ambulance1122.jpg',
      'https://newsimage.radio.gov.pk/20230717/1689587705.jpg',
      'https://ahgroup-pk.com/blog/wp-content/uploads/2022/07/Englishnews-2-1024x500.jpg',
      'https://www.rescue.gov.pk/Images/Ambulance/1.jpg',
      'https://www.rescue.gov.pk/Images/Fire/2.jpg',
    ],
    mapUrl: 'https://maps.app.goo.gl/QvAvHKaHB98mtTCw8',
    phone: '(0925) 650038', 
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % (data.imageURLs ? data.imageURLs.length : 1);
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({
            x: nextIndex * width,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [data.imageURLs]);

  const goBackButton = () => {
    navigation.goBack();
  };

  const onButtonPress = () => {
    setIsFavorite(!isFavorite);
  };

  const openMap = () => {
    if (data.mapUrl) {
      Linking.openURL(data.mapUrl).catch((err) =>
        console.error('Failed to open map URL:', err)
      );
    } else {
      console.warn('No map URL available:', data.mapUrl);
    }
  };

  const openPhone = () => {
    if (data.phone) {
      const phoneUrl = `tel:${data.phone}`; // Create the phone link
      Linking.openURL(phoneUrl).catch((err) =>
        console.error('Failed to open phone link:', err)
      );
    } else {
      console.warn('No phone number available:', data.phone);
    }
  };

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollPosition / width);
    setCurrentIndex(currentIndex);
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.headerImageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            ref={scrollViewRef}>
            {data.imageURLs &&
              data.imageURLs.map((uri, index) => (
                <Image key={index} source={{ uri }} style={style.headerImage} />
              ))}
          </ScrollView>
          <View style={styles.headerButtonsContainer}>
            <GoBackComponent onPress={goBackButton} style={styles.headerButton} />
            <FavouriteTag
              onPress={onButtonPress}
              loading={false}
              isFavorite={isFavorite}
              style={styles.headerButton}
            />
          </View>
          <View style={styles.pagination}>
            {data.imageURLs &&
              data.imageURLs.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    index === currentIndex ? styles.activeDot : styles.inactiveDot,
                  ]}
                />
              ))}
          </View>
        </View>
        <View style={styles.MainView}>
          <View style={styles.detailsContainer1}>
            <View style={styles.detailHeader2}>
              <Text style={styles.DR3}>Detail</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.reviewButton4}
              onPress={() => navigation.navigate('Reviews')}>
              <Text style={styles.DR3}>Review</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.j1}>
            <View style={styles.j2}>
              <Text style={styles.j3}>Rescue 1122 Orakzai</Text>
            </View>
            <View style={styles.j4}>
              <View style={styles.j5}>
                <Image source={icons.star} style={styles.j6} />
              </View>
              <View style={styles.j7}>
                <Text style={styles.j8}>4.9</Text>
              </View>
            </View>
          </View>
          <View style={style.j9}>
            <Text style={styles.DR3}>Services</Text>
          </View>
          <View style={styles.servicesContainer}>
            <Text style={styles.j12}>Emergency Services</Text>
            <Text style={styles.j12}>Medical Assistance</Text>
            <Text style={styles.j12}>First Aid</Text>
          </View>
          <View style={style.j9}>
            <Text style={styles.DR3}>Description</Text>
          </View>
          <View style={styles.servicesContainer}>
            <Text style={styles.j12}>
              RESCUE1122 is an emergency service in Pakistan that provides quick medical assistance, fire rescue, and disaster management. It offers 24/7 emergency response through trained teams and equipment, ensuring help during accidents, natural disasters, or medical emergencies.
            </Text>
          </View>
          <View style={styles.j13}>
            <Text style={styles.DR3}>Overview</Text>
          </View>
          <View style={styles.j14}>
            <View style={styles.j16}>
              <Image source={icons.location} style={styles.j15} />
            </View>
            <View style={styles.j17}>
              <Text style={styles.j12}>Kalaya Head Qarter Lower Orakzai Rescue1122 Deptt</Text>
            </View>
          </View>
          <TouchableOpacity onPress={openPhone}>
            <View style={styles.j14}>
              <View style={styles.j16}>
                <Image source={icons.phone} style={styles.j15} />
              </View>
              <View style={styles.j17}>
                <Text style={styles.j12}>{data.phone}</Text>
              </View>
            </View>
          </TouchableOpacity>
          <View style={styles.j14}>
            <View style={styles.j16}>
              <Image source={icons.time} style={styles.j15} />
            </View>
            <View style={styles.j17}>
              <Text style={styles.j12}>24 Hours available</Text>
            </View>
            
          </View>
          <View style={styles.j14}>
            <View style={styles.j16}>
              <Image source={icons.email} style={styles.j15} />
            </View>
            <View style={styles.j17}>
              <Text style={styles.j12}>jahangirjani3333@gmail.com</Text>
            </View>
            
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity activeOpacity={0.8} onPress={openMap}>
        <LinearGradient
          start={{ x: 0.4, y: 0.5 }}
          end={{ x: 0.7, y: 0 }}
          colors={['#53A9DA', '#71C6D9']}
          style={styles.j18}>
          <Text style={styles.j19}>Explore</Text>
        </LinearGradient>
      </TouchableOpacity>
      <View style={{ marginBottom: 10 }}></View>
    </View>
  );
};

const style = StyleSheet.create({
  headerImage: {
    width,
    height: height * 0.4,
    resizeMode: 'cover',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
});

export default RESCUE1122Screen;
