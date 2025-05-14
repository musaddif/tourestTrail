import React, { useEffect, useState } from 'react';
import { View, Image, ScrollView, Text, TouchableOpacity, Linking } from 'react-native';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import GoBackComponent from '../../Components/Cells/GoBackComponent';
import FavouriteTag from '../../Components/Cells/FavouriteTag';
import icons from '../../Assest/icons';
import style from '../Auth/LoginScreenStyle';
import styles from '../Drawer/DetailPageStyles';

const DetailPage = ({ navigation, route }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [data, setData] = useState({});
  const [headerImage, setHeaderImage] = useState('');
  const [mapUrl, setMapUrl] = useState('');

  useEffect(() => {
    const { item } = route.params || {};
    if (item) {
      setData(item);
      setHeaderImage(item.imageURLs?.[0] || '');
      setMapUrl(item.mapUrl || '');
    }
  }, [route.params]);

  const handleGoBack = () => navigation.goBack();
  const toggleFavorite = () => setIsFavorite((prev) => !prev);
  const handleImagePress = (uri) => setHeaderImage(uri);
  const openMap = () => {
    if (mapUrl) {
      Linking.openURL(mapUrl).catch((err) =>
        console.error('Failed to open map URL:', err)
      );
    } else {
      console.warn('No map URL available.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header Section */}
        <View style={styles.headerContainer}>
          {headerImage && <Image source={{ uri: headerImage }} style={styles.headerImage} />}
          <View style={styles.headerTop}>
            <GoBackComponent onPress={handleGoBack} />
            <FavouriteTag onPress={toggleFavorite} loading={false} />
          </View>
        </View>

        {/* Image Thumbnails */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.smallImagesContainer}>
            {data.imageURLs?.map((item, index) => (
              <TouchableOpacity key={index} onPress={() => handleImagePress(item)}>
                <Image source={{ uri: item }} style={styles.smallImage} />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Details Section */}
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

        {/* Location and Rating */}
        <View style={styles.detailsContainer11}>
          <View style={styles.locationContainer}>
            <Text style={styles.sectionTitle}>{data.location || 'Unknown Location'}</Text>
          </View>
          <View style={styles.ratingContainer}>
            <Image source={icons.star22} style={styles.starIcon} />
            <Text style={styles.sectionTitle}>5.9</Text>
          </View>
        </View>

        {/* Location Info */}
        <View style={styles.locationInfo}>
          <Image source={icons.location} style={styles.locationIcon} />
          <Text>{data.location || 'Orakzai'}</Text>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.sectionContent}>{data.description || 'No description available.'}</Text>
        </View>
        <View style={styles.descriptionContainer3}><Text style={styles.sectionTitle}>Facilities </Text>
        </View>
         {/* <View style={styles.descriptionContainer2}>
          <Text style={styles.sectionContent}>{data. Facilities|| 'Visit to explore and check the facilities of the popular place'}</Text>
        </View> */}
        <View style={styles.descriptionContainer2}>
  {data.Facilities && data.Facilities.length > 0 ? (
    data.Facilities.map((item, index) => (
      <Text 
        key={index} 
        style={styles.descriptionContainer2text}
      >
        {item}
      </Text>
    ))
  ) : (
    <Text style={styles.descriptionContainer2text2}>
      Visit to explore and check the facilities of the popular place
    </Text>
  )}
</View>

      </ScrollView>

      {/* Explore Button */}
      {mapUrl && (
        <TouchableOpacity activeOpacity={0.8} onPress={openMap}>
          <LinearGradient
            start={{ x: 0.4, y: 0.5 }}
            end={{ x: 0.7, y: 0 }}
            colors={['#53A9DA', '#71C6D9']}
            style={style.linearGradient1234}>
            <Text style={style.w3}>Explore</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
      
      <View style={{ marginBottom: 10 }} />
    </View>
  );
};

export default DetailPage;
