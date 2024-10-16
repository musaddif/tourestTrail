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
import TextTicker from 'react-native-text-ticker';
import icons from '../../Assest/icons';
import style from '../../Containers/Drawer/CarScreenStyle';
import LinearGradient from 'react-native-linear-gradient';
import {color} from 'react-native-reanimated';

const {width, height} = Dimensions.get('window');

const HotelDetailScreen = ({navigation, route}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const {item} = route.params;
  const {
    description,
    hotelname,
    specialoffer,
    location,
    phone,
    price,
    city,
    rating,
    data,
    phoneNumber,
    imageURLs,
  } = item;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % (imageURLs ? imageURLs.length : 1);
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
  }, [imageURLs]);

  const goBackButton = () => {
    navigation.goBack();
  };

  const onButtonPress = () => {
    setIsFavorite(!isFavorite);
  };

  const handleScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollPosition / width);
    setCurrentIndex(currentIndex);
  };

  const openPhone = phoneNumber => {
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch(err =>
      console.error("Couldn't open phone dialer", err),
    );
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
          {imageURLs &&
            imageURLs.map((uri, index) => (
              <Image key={index} source={{uri}} style={styles.headerImage} />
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
          {imageURLs &&
            imageURLs.map((_, index) => (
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
      <View style={styles.detailsContainer}>
        <View style={styles.headingContainer}>
          <View style={styles.v1}>
            <Text style={styles.title}> {hotelname}</Text>
          </View>
          <View style={styles.v2}>
            <Text style={styles.title2}> {price}/ Night</Text>
          </View>
        </View>
        <View style={styles.v3}>
          <View>
            <Image source={icons.location} style={styles.loc12} />
          </View>
          <View>
            <Text style={styles.v4}>{city}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.v5}>
          <View>
            <Image source={icons.star} style={styles.v6} />
          </View>
          <View style={styles.v7}>
            <Text style={style.s15}>{rating}</Text>
          </View>
          <View style={styles.v8}>
            <Text style={style.s15}>(15 review)</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.v9}>
          <Text style={styles.v10}>Highlights</Text>
        </View>
        <View style={styles.a1}>
          <View style={styles.a2}>
            <View style={styles.j1}>
              <View style={styles.j2}>
                <Image source={icons.SecurityG} style={styles.sec} />
              </View>
              <View style={styles.j3}>
                <Text style={styles.j4}>Security Guard</Text>
              </View>
            </View>
          </View>
          <View style={styles.a3}>
            <View style={styles.j1}>
              <View style={styles.j2}>
                <Image source={icons.sedan} style={styles.sec} />
              </View>
              <View style={styles.j3}>
                <Text style={styles.j4}>Parking</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.a1}>
          <View style={styles.a2}>
            <View style={styles.j1}>
              <View style={styles.j2}>
                <Image source={icons.electercity} style={styles.sec} />
              </View>
              <View style={styles.j3}>
                <Text style={styles.j4}>Electercity</Text>
              </View>
            </View>
          </View>
          <View style={styles.a3}>
            <View style={styles.j1}>
              <View style={styles.j2}>
                <Image source={icons.foods} style={styles.sec} />
              </View>
              <View style={styles.j3}>
                <Text style={styles.j4}>food</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.v9}>
          <Text style={styles.v10}>About Hotel</Text>
        </View>
        <View style={styles.v11}>
          <Text style={styles.v12}>{description}</Text>
        </View>
        <View style={styles.v13}>
          <Text style={styles.v14}>Room Services</Text>
        </View>
        <TouchableOpacity style={styles.v15}>
          <Image
            source={require('../../Assest/Images/LocationMap2.png')}
            style={styles.v16}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => openPhone(phoneNumber)}>
          <LinearGradient
            start={{x: 0.4, y: 0.5}}
            end={{x: 0.7, y: 0}}
            colors={['#53A9DA', '#71C6D9']}
            style={styles.linearGradient123}>
            <Text style={styles.w3}>Book Now</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  v1: {width: '70%'},
  headerImageContainer: {
    position: 'relative',
  },
  headerImage: {
    width,
    height: height * 0.4,
    resizeMode: 'cover',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  j1: {
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center',
  },
  j2: {
    width: '25%',
    marginLeft: '5%',
  },
  j3: {
    width: '75%',
  },
  j4: {fontSize: 14, fontWeight: '500'},
  a2: {
    backgroundColor: '#F3F3F3',
    height: 32,
    width: '45%',
    borderRadius: 8,
  },
  a3: {
    marginLeft: '10%',
    backgroundColor: '#F3F3F3',
    height: 32,
    width: '45%',
    borderRadius: 8,
  },
  linearGradient123: {
    backgroundColor: Color.button,
    height: 48,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 52,
    marginTop: 24,
  },
  a1: {flexDirection: 'row', width: '100%', marginTop: 21},
  w3: {fontSize: 16, color: 'white', fontWeight: '500'},
  headerButtonsContainer: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerButton: {
    padding: 8,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  pagination: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loc12: {height: 22, width: 22, tintColor: Color.secondary},
  sec: {height: 22, width: 22, tintColor: Color.black},
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: Color.white,
    borderRadius: 4,
  },
  inactiveDot: {
    backgroundColor: Color.black,
  },
  detailsContainer: {
    marginLeft: '4%',
    marginRight: '4%',
    width: '92%',
    marginTop: 24,
  },
  headingContainer: {
    width: '100%',
    flexDirection: 'row',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Color.black,
    marginBottom: 8,
  },
  title2: {
    fontSize: 14,
    fontWeight: '500',
    color: Color.secondary,
    //marginBottom: 8,
  },
  Rtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Color.black,
    marginBottom: 8,
  },
  Rtitle2: {
    fontSize: 14,
    fontWeight: '400',
    // color: Color.secondary,
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 16,
    color: Color.black,
    marginBottom: 8,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  v2: {width: '30%'},
  phoneText: {
    fontSize: 16,
    color: Color.primary,
  },
  v3: {flexDirection: 'row', marginLeft: '3%'},
  v4: {fontFamily: 'Poppins', fontSize: 14, fontWeight: '400'},
  v5: {flexDirection: 'row', marginTop: 8, marginLeft: 16},
  v6: {height: 16, width: 16, tintColor: Color.secondary},
  v7: {marginLeft: 8},
  v8: {marginLeft: 8},
  v9: {marginTop: 24},
  v10: {
    fontFamily: 'Poppins',
    fontSize: 20,
    fontWeight: 'bold',
    color: Color.black,
  },
  v11: {marginTop: 14},
  v12: {
    fontFamily: 'Poppins',
    fontWeight: '400',
    fontSize: 14,
    color: Color.black,
  },
  v13: {marginTop: 24},
  v14: {
    fontFamily: 'Poppins',
    fontSize: 20,
    fontWeight: 'bold',
    color: Color.black,
  },
  v15: {marginTop: 24},
  v16: {width: '100%'},
});

export default HotelDetailScreen;
