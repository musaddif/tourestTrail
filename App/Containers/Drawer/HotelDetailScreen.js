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

const {width, height} = Dimensions.get('window');

const HotelDetailScreen = ({navigation, route}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [data, setData] = useState({});
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  useEffect(() => {
    const {item} = route.params;
    if (item) {
      setData(item);
      setDescription(item.description || '');
      setLocation(item.location || '');
      setPhone(item.phone || ''); // assuming phone number is available in item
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

  const handlePhonePress = () => {
    if (phone) {
      Linking.openURL(`tel:${phone}`);
    }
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
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>Hotel Details</Text>
        <Text style={styles.sectionContent}>{description}</Text>
        <Text style={styles.sectionContent}>Location: {location}</Text>
        <TouchableOpacity
          style={styles.phoneContainer}
          onPress={handlePhonePress}>
          <Image
            source={require('../../Assest/Images/phone.jpg')}
            style={styles.phoneIcon}
          />
          <Text style={styles.phoneText}>Call Now</Text>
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
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Color.black,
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
  phoneIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  phoneText: {
    fontSize: 16,
    color: Color.primary,
  },
});

export default HotelDetailScreen;
