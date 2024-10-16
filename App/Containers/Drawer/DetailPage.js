import React, {useEffect, useState} from 'react';
import {View, Image, ScrollView, Text, TouchableOpacity} from 'react-native';
import Color from '../../Theme/Color';
import GoBackComponent from '../../Components/Cells/GoBackComponent';
import FavouriteTag from '../../Components/Cells/FavouriteTag';
import icons from '../../Assest/icons';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import style from '../Auth/LoginScreenStyle';
import styles from '../Drawer/DetailPageStyles';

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
  }, [route.params]);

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
      <ScrollView>
        <View style={styles.headerContainer}>
          {headerImage !== '' && (
            <Image source={{uri: headerImage}} style={styles.headerImage} />
          )}
          <View style={styles.headerTop}>
            <GoBackComponent onPress={goBackButton} />
            <FavouriteTag onPress={onButtonPress} loading={false} />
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
          <View style={styles.detailHeader}>
            <Text style={styles.DR}>Detail</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.reviewButton}
            onPress={() => navigation.navigate('Reviews')}>
            <Text style={styles.DR}>Review</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.detailsContainer11}>
          <View style={styles.locationContainer}>
            <Text style={styles.sectionTitle}>{location}</Text>
          </View>
          <View style={styles.ratingContainer}>
            <Image source={icons.star22} style={styles.starIcon} />
            <Text style={styles.sectionTitle}>5.9</Text>
          </View>
        </View>
        <View style={styles.locationInfo}>
          <Image source={icons.location} style={styles.locationIcon} />
          <Text>Orakzai</Text>
        </View>
        <View style={styles.descriptionContainer}>
          <Text style={styles.sectionContent}>{description}</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Maps')}>
          <LinearGradient
            start={{x: 0.4, y: 0.5}}
            end={{x: 0.7, y: 0}}
            colors={['#53A9DA', '#71C6D9']}
            style={style.linearGradient1234}>
            <Text style={style.w3}>Explore</Text>
          </LinearGradient>
        </TouchableOpacity>
        <View style={{marginBottom: 20}}></View>
      </ScrollView>
    </View>
  );
};
export default DetailPage;
