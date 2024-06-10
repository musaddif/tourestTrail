import React from 'react';
import {View, Text} from 'react-native';
import MapView from 'react-native-maps'; // Import MapView directly

const Map = () => {
  return (
    <View style={{flex: 1}}>
      <MapView
        style={{width: '100%', height: '100%'}}
        initialRegion={{
          latitude: 33.711901694760215,
          longitude: 70.85058341967952,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      />
    </View>
  );
};

export default Map;
