import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  Image, // Import Image component
} from 'react-native';
import Ionicons from 'react-native-vector-icons/FontAwesome';
import Color from '../../Theme/Color';
import {color} from 'react-native-reanimated';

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
        profilePic: require('../../Assest/Images/okz10.jpg'),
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
    <View style={{flex: 1, backgroundColor: Color.white}}>
      <View style={{padding: 10}}>
        <Text style={{color: Color.black}}>Write Your Review:</Text>
        <TextInput
          style={{
            height: 100,
            borderColor: 'gray',
            borderWidth: 1,
            marginVertical: 10,
            paddingHorizontal: 10,
            borderRadius: 5,
            textAlignVertical: 'top',
            color: Color.black,
          }}
          multiline
          placeholder="Write your review here..."
          value={reviewText}
          onChangeText={text => setReviewText(text)}
        />
        <Text style={{color: Color.black}}>Rating:</Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {renderStarRating(rating)}
        </View>
        <View style={{alignItems: 'center', marginTop: 20}}>
          <TouchableOpacity
            onPress={handleReviewSubmit}
            style={{
              height: 40,
              width: '90%',
              backgroundColor: Color.button,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{fontSize: 14, color: Color.white, fontWeight: '500'}}>
              SUBMIT REVIEW
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={{flex: 1}}>
        <Text
          style={{
            fontSize: 20,

            textAlign: 'center',
            marginVertical: 10,
            color: Color.black,
          }}>
          Ratings & Reviews
        </Text>
        <FlatList
          data={reviews}
          renderItem={({item}) => (
            <View
              style={{
                padding: 10,
                borderBottomWidth: 1,
                borderBottomColor: '#ccc',
                flexDirection: 'row',
              }}>
              <Image
                source={item.user.profilePic}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  marginRight: 10,
                }}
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
