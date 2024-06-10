import React, {useState} from 'react';
import {IconButton} from 'react-native-paper';

const FavouriteTag = ({onPress, loading}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handlePress = () => {
    setIsClicked(!isClicked);
    onPress();
  };

  return (
    <IconButton
      size={30}
      mode="contained-tonal"
      icon={isClicked ? 'heart' : 'heart-outline'}
      color={isClicked ? 'red' : 'white'}
      onPress={handlePress}
      disabled={loading}
      animated={true}
    />
  );
};

export default FavouriteTag;
