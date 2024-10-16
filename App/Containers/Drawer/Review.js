import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/FontAwesome';
import {styles} from './ReviewStyle';
import LinearGradient from 'react-native-linear-gradient';
import style from '../Auth/LoginScreenStyle';

const ReviewScreen = () => {
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState([]);

  const handleReviewSubmit = () => {
    // Dummy implementation to add review to the list
    const newReview = {
      reviewText,
      rating,
      user: {
        username: 'Javed iqbal',
        profilePic: require('../../Assest/Images/humanImage.png'),
      },
    };
    setReviews([...reviews, newReview]);

    // Reset review input fields after submission
    setReviewText('');
    setRating(0);
  };

  const renderStarRating = value => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity key={i} onPress={() => setRating(i)}>
          <Ionicons
            name={i <= value ? 'star' : 'star-o'}
            size={24}
            color={i <= value ? 'orange' : 'gray'}
          />
        </TouchableOpacity>,
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.reviewText}>Write Your Review:</Text>
        <TextInput
          style={styles.input}
          multiline
          placeholder="Write your review here..."
          value={reviewText}
          onChangeText={text => setReviewText(text)}
        />
        <Text style={styles.ratingText}>Rating:</Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {renderStarRating(rating)}
        </View>
        <View style={{marginTop: 20}}>
          <TouchableOpacity activeOpacity={0.8} onPress={handleReviewSubmit}>
            <LinearGradient
              start={{x: 0.4, y: 0.5}}
              end={{x: 0.7, y: 0}}
              colors={['#53A9DA', '#71C6D9']}
              style={styles.submitButton}>
              <Text style={style.w3}>SUBMIT REVIEW</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.reviewListContainer}>
        <Text style={styles.reviewHeaderText}>Ratings & Reviews</Text>
        <FlatList
          data={reviews}
          renderItem={({item}) => (
            <View style={styles.reviewItemContainer}>
              <Image
                source={item.user.profilePic}
                style={styles.profileImage}
              />
              <View style={{flex: 1}}>
                <Text style={{fontWeight: 'bold'}}>{item.user.username}</Text>
                <Text>{item.reviewText}</Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 5,
                  }}>
                  {renderStarRating(item.rating)}
                </View>
              </View>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </View>
  );
};

export default ReviewScreen;
