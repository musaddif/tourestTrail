import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Color from '../../Theme/Color';
import GoBackComponent from '../../Components/Cells/GoBackComponent';
import FavouriteTag from '../../Components/Cells/FavouriteTag';
import _ from 'lodash';

const {width, height} = Dimensions.get('window');
const smallImageSize = width * 0.2;

const DetailPage = ({navigation, route}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [data, setData] = useState('');
  const [headerImage, setHeaderImage] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    const {item} = route.params;
    if (item) {
      setData(item);
      setHeaderImage(item.imageURLs[0]);
      setDescription(item.description);
      setLocation(item.location);
    }
  }, []);

  const goBackButton = () => {
    navigation.goBack();
  };

  const onButtonPress = () => {
    setIsFavorite(!isFavorite);
  };

  const handleImagePress = uri => {
    setHeaderImage(uri);
  };

  return (
    <View style={styles.container}>
      <View style={styles.f1}>
        <View style={styles.f2}>
          <View style={styles.f3}>
            <GoBackComponent onPress={goBackButton} />
          </View>
          <View style={styles.f5}>
            <FavouriteTag onPress={onButtonPress} loading={false} />
          </View>
          <View style={styles.f6}>
            <GoBackComponent onPress={goBackButton} />
          </View>
        </View>
        <View style={styles.f4}>
          {headerImage !== '' && (
            <Image source={{uri: headerImage}} style={styles.headerImage} />
          )}
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.smallImagesContainer}>
          {_.map(data.imageURLs, (item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleImagePress(item)}>
              <Image source={{uri: item}} style={styles.smallImage} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <View style={styles.detailsContainer}>
        <View style={styles.smgview}>
          <Text style={styles.DR}>Detail</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.imgview}
          onPress={() => navigation.navigate('Reviews')}>
          <Text style={styles.DR}>Review</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.detailsContainer}>
        <View style={styles.smgview}>
          <Text style={styles.sectionTitle}>{location}</Text>
        </View>
        <View style={styles.imgview}>
          <Image
            source={require('../../Assest/Images/star.png')}
            style={styles.imgstyle}
          />
          <Text style={styles.sectionTitle}>5.9</Text>
        </View>
      </View>
      <View style={styles.imagestyle}>
        <Image source={require('../../Assest/Images/location.png')} />
        <Text>Orakzai</Text>
      </View>

      <View style={styles.DiscriptionContanier}>
        <Text style={styles.sectionContent}>{description}</Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Maps')}
        activeOpacity={0.7}
        style={styles.explore}>
        <Text style={styles.exploretext}>Explore</Text>
      </TouchableOpacity>
      <View style={{marginBottom: 20}}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  f2: {
    flexDirection: 'row',
    position: 'absolute',
    width: '100%',
    zIndex: 1,
    marginTop: height * 0.03,
  },
  f3: {
    flex: 1,
    justifyContent: 'center',
  },
  f5: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  f6: {
    justifyContent: 'center',
  },
  explore: {
    backgroundColor: Color.button,
    height: 40,
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginHorizontal: '5%',
    marginTop: height * 0.03,
  },
  f4: {
    alignItems: 'center',
    height: height * 0.35,
    marginVertical: 3,
    width: '100%',
    zIndex: 0,
  },
  f1: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: '3%',
    marginRight: '3%',
    width: '94%',
  },
  exploretext: {fontSize: 16, color: 'white', fontWeight: '500'},
  smgview: {width: '50%'},
  headerImage: {
    width: '100%',
    height: height * 0.4,
    resizeMode: 'cover',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginTop: 12,
  },
  imgstyle: {width: 28, height: 23},
  imgview: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  smallImagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginTop: height * 0.3,
  },
  smallImage: {
    width: smallImageSize,
    height: smallImageSize,
    borderRadius: 10,
    margin: 6,
  },
  detailsContainer: {
    flexDirection: 'row',
    padding: 10,
    marginLeft: 24,
    marginRight: 24,
  },
  DiscriptionContanier: {
    padding: 10,
    marginLeft: 24,
    marginRight: 24,
    height: 120,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'black',
  },
  sectionContent: {
    fontSize: 12,
    color: 'black',
  },
  imagestyle: {
    marginLeft: 24,
    flexDirection: 'row',
  },
  address: {marginLeft: 20, marginRight: 20, color: 'black'},
  DR: {color: Color.secondary, fontSize: 14, fontWeight: '700'},
});

export default DetailPage;
