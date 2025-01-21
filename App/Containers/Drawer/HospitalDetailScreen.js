import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Image,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Linking,
} from 'react-native';
import Color from '../../Theme/Color';
import GoBackComponent from '../../Components/Cells/GoBackComponent';
import FavouriteTag from '../../Components/Cells/FavouriteTag';
import styles from './HospitalDetailScreenStyle';
import icons from '../../Assest/icons';
import LinearGradient from 'react-native-linear-gradient';
const {width, height} = Dimensions.get('window');

const HospitalDetailScreen = ({navigation, route}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [data, setData] = useState({});
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [hotelname, setHotelname] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    const {item} = route.params;
    if (item) {
      setData(item);
      setDescription(item.description || '');
      setHotelname(item.hotelname || '');
      setLocation(item.location || '');
      setPhone(item.phone || ''); 
    }
  }, [route.params]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex =
          (prevIndex + 1) % (data.imageURLs ? data.imageURLs.length : 1);
        if (scrollViewRef.current) {
          scrollViewRef.current.scrollTo({
            x: nextIndex * width,
            animated: true,
          });
        }
        return nextIndex;
      });
    }, 3000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [data.imageURLs]);

  const goBackButton = () => {
    navigation.goBack();
  };

  const onButtonPress = () => {
    setIsFavorite(!isFavorite);
  };
   const openPhone = phoneNumber => {
      const url = `tel:${phoneNumber}`;
      Linking.openURL(url).catch(err =>
        console.error("Couldn't open phone dialer", err),
      );
    };

  const handleScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollPosition / width);
    setCurrentIndex(currentIndex);
  };

  return (
    <ScrollView style={styles.container}>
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
              <Image key={index} source={{uri}} style={style.headerImage} />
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
                  index === currentIndex
                    ? styles.activeDot
                    : styles.inactiveDot,
                ]}
              />
            ))}
        </View>
      </View>
     <View style={{marginLeft:'4%',marginRight:'4%'}}>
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
          <View style={styles.j2}><Text style={styles.j3}>IQBAL Medical Centre Orakzai</Text></View>
         <View style={styles.j4}>
        <View style={styles.j5}>
          <Image source={icons.star} style={styles.j6} />
        </View>
        <View style={styles.j7}><Text style={styles.j8}>4.2</Text></View>
         </View>
        </View>
        <View style={styles.j9}><Text style={styles.j10}>General Hospital</Text></View>
        <View style={style.j9}>
          <Text style={styles.DR3}>Services</Text>
        </View>
        <View style={styles.j11}>
            <Text style={styles.j12}>Emergency Services.</Text>
            <Text style={styles.j12}>Advanced Technologies.</Text>
            <Text style={styles.j12}>Specialized Departments</Text>
            <Text style={styles.j12}>24/7 Pharmacy.</Text>
            <Text style={styles.j12}>Patient-friendly environment.</Text>
        </View>
        <View style={styles.j13}>
          <Text style={styles.DR3}>Overview</Text>
        </View>
        <View style={styles.j14}>
        <View style={styles.j16}><Image source={icons.location} style={styles.j15} /></View>
        <View style={styles.j17}>
          <Text style={styles.j12}>Utman khel, District Lower Orakzai</Text>
        </View>
        </View>
       <TouchableOpacity onPress={() => openPhone(data.phoneNumber)}>
       <View style={styles.j14}>
        <View style={styles.j16}><Image source={icons.phone} style={styles.j15} /></View>
        <View style={styles.j17}>
          <Text style={styles.j12}>03352000832</Text>
        </View>
        </View>
       </TouchableOpacity>
       <View style={styles.j14}>
        <View style={styles.j16}><Image source={icons.time} style={styles.j15} /></View>
        <View style={styles.j17}>
          <Text style={styles.j12}>24 HOURS (Open)</Text>
        </View>
        </View>
         
     </View>
     <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('Maps')}>
                  <LinearGradient
                    start={{x: 0.4, y: 0.5}}
                    end={{x: 0.7, y: 0}}
                    colors={['#53A9DA', '#71C6D9']}
                    style={styles.j18}>
                    <Text style={styles.j19}>Explore</Text>
                  </LinearGradient>
                </TouchableOpacity>
      <View style={{marginBottom: 20}}></View>
    </ScrollView>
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

export default HospitalDetailScreen;
