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
import styles from './CarDetailScreenStyle';
import icons from '../../Assest/icons';

const {width, height} = Dimensions.get('window');

const CarDetailScreen = ({navigation, route}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [data, setData] = useState({});
  const [Carname, setCarname] = useState('');
  const [location, setLocation] = useState('');
  const [DriverName, setDriverName] = useState('');
  const [rating, setrating] = useState('');
  const [price, setprice] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const [Engin, setEngin] = useState('');
  const [Sets, setSets] = useState('');
  const [AorM, setAorM] = useState('');
  const [Model, setModel] = useState('');
  const [Doors, setDoors] = useState('');
  const [Speed, setSpeed] = useState('');

  useEffect(() => {
    const {item} = route.params;
    if (item) {
      setData(item);
      setCarname(item.Carname || '');
      setLocation(item.location || '');
      setrating(item.rating || '');
      setDriverName(item.DriverName || '');
      setprice(item.price || '');
      setEngin(item.Engin || '');
      setSets(item.Sets || '');
      setAorM(item.AorM || '');
      setModel(item.Model || '');
      setDoors(item.Doors || '');
      setSpeed(item.Speed || '');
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
    }, 3000);

    return () => clearInterval(interval);
  }, [data.imageURLs]);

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

  const openWhatsApp = (phoneNumber, message) => {
    const url = `whatsapp://send?phone=${phoneNumber}&text=${encodeURIComponent(
      message,
    )}`;
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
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
      <View style={styles.v1}>
        <View>
          <Text style={styles.v2}>Available</Text>
        </View>
        <View style={styles.v3}>
          <View style={styles.v4}>
            <Text style={styles.v5}>{Carname}</Text>
          </View>

          <View style={styles.v6}>
            <Image source={icons.star} style={{height: 24, width: 24}} />
          </View>
          <View style={styles.v7}>
            <Text style={styles.v8}>{rating}</Text>
          </View>
        </View>
        <View style={styles.v9}>
          <View style={styles.v10}>
            <View style={styles.v11}>
              <Image
                source={require('../../Assest/Images/humanImage.png')}
                style={styles.v12}
              />
            </View>
            <View style={styles.v13}>
              <View style={styles.v14}>
                <Text style={styles.v15}>{DriverName}</Text>
              </View>
              <View>
                <Text>{location}</Text>
              </View>
            </View>
          </View>
          <View style={styles.v16}>
            <TouchableOpacity
              onPress={() =>
                openWhatsApp(
                  data.phoneNumber,
                  ' Hi *---From Tourists Trail----*  I need a rid ',
                )
              }>
              <Image source={icons.whatsapp} style={{height: 24, width: 24}} />
            </TouchableOpacity>
          </View>
          <View style={styles.v17}>
            <TouchableOpacity onPress={() => openPhone(data.phoneNumber)}>
              <Image source={icons.phone} style={{height: 28, width: 28}} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.v18}>
          <View style={styles.v19}>
            <Image source={require('../../Assest/Images/clock.png')} />
          </View>
          <View>
            <Text style={styles.v20}>7.00 am - 8 pm</Text>
          </View>
        </View>
        <View style={styles.v21}>
          <Text style={styles.v22}>(Open)</Text>
        </View>
      </View>
      <View style={styles.v23}></View>
      <View style={styles.v24}>
        <View style={styles.v25}>
          <Text style={styles.v26}>Specification</Text>
        </View>
        <View style={styles.v27}>
          <View style={styles.v28}>
            <View style={styles.v29}>
              <Image source={require('../../Assest/Images/engine.png')} />
              <Text style={styles.v30}>{Engin}</Text>
            </View>
            <View style={styles.v31}>
              <Image source={require('../../Assest/Images/seat.png')} />
              <Text style={styles.v30}>{Sets} seats</Text>
            </View>
            <View style={styles.v32}>
              <Image source={require('../../Assest/Images/ghar.png')} />
              <Text style={styles.v30}>{AorM}</Text>
            </View>
          </View>
          <View style={styles.v28}>
            <View style={styles.v29}>
              <Image source={require('../../Assest/Images/model.png')} />
              <Text style={styles.v30}>{Model}</Text>
            </View>
            <View style={styles.v31}>
              <Image source={require('../../Assest/Images/Doors.png')} />
              <Text style={styles.v30}>{Doors}xDoor</Text>
            </View>
            <View style={styles.v32}>
              <Image source={require('../../Assest/Images/speed.png')} />
              <Text style={styles.v30}>{Speed} Km/h</Text>
            </View>
          </View>
        </View>
        <View style={styles.v33}>
          <Image source={require('../../Assest/Images/locationMap.png')} />
        </View>
        <View style={styles.v34}>
          <View style={styles.v35}>
            <Text style={styles.v36}>{price}/Day</Text>
          </View>

          <TouchableOpacity
            onPress={() => openPhone(data.phoneNumber)}
            activeOpacity={0.7}
            style={styles.v37}>
            <Text style={styles.v38}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default CarDetailScreen;
