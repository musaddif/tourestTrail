import React from 'react';
import {View, Dimensions} from 'react-native';
import ImageViewer from 'react-native-image-zoom-viewer';

const Map = () => {
  const images = [
    {
      props: {
        source: require('../../Assest/Images/okzmap.png'),
      },
    },
  ];

  return (
    <View style={{flex: 1}}>
      <ImageViewer
        imageUrls={images}
        style={{height: Dimensions.get('window').height, width: '100%'}}
      />
    </View>
  );
};

export default Map;
