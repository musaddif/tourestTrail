import React from 'react';
import {View} from 'react-native';
import Colors from '../../Theme/Color';
import {IconButton} from 'react-native-paper';

const GoBackComponent = ({onPress}) => {
  return (
    <View
      style={{
        // backgroundColor: Colors.error,
        borderRadius: 100,
        marginLeft: 8,
        marginTop: 5,
      }}>
      <IconButton
        onPress={onPress}
        mode="contained-tonal"
        icon={'arrow-left'} // Changed to always show the left arrow
        size={26}
        // color={Colors.black}
        animated={false}
      />
    </View>
  );
};

export default GoBackComponent;
