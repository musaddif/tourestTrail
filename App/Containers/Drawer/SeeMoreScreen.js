import React from 'react';
import {Text, View, FlatList} from 'react-native';
import styles from './HomeScreenStyle';
import Places from './TouristsTrail.json';
import UserCard from '../../Components/Cells/PlaceCard2';
import Color from '../../Theme/Color';
const SeeMoreScreen = ({navigation}) => {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Color.background,
      }}>
      <View style={{margin: '4%'}}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          horizontal={false}
          data={Places}
          renderItem={({item}) => (
            <UserCard
              user={item}
              onPress={() => navigation.navigate('DetailPage', {item})}
            />
          )}
        />
      </View>
    </View>
  );
};
export default SeeMoreScreen;
