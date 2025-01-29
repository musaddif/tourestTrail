import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import icons from '../../Assest/icons';
import Style from './MoorScreenStyle';

const items = [
  { name: 'CAR', icon: icons.car, navigateTo: 'Cars' },
  { name: 'HOTELS', icon: icons.hotel, navigateTo: 'Hotels' },
  { name: 'MECHANICS', icon: icons.mechanic,navigateTo:'MechanicsScreens'},
  { name: 'PETROL PUMPS', icon: icons.PetrolPump, navigateTo: 'PetrolPump' },
  { name: 'HOSPITALS', icon: icons.hospital, navigateTo: 'Food' },
  { name: 'STORES', icon: icons.Market,navigateTo:'StoreScreens' },
  { name: 'RESCUE 1122', icon: icons.Rescue1122,navigateTo:'RESCUE1122' },
  { name: 'ABOUT US', icon: icons.AboutUs,navigateTo: 'BioScreen' },
];

const groupItems = (items) => {
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    rows.push(items.slice(i, i + 2));
  }
  return rows;
};

const MoreScreen = ({ navigation }) => {
  const rows = groupItems(items);

  return (
    <View style={Style.Contanir}>
      <ScrollView>
        <View style={Style.MContanir}>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={Style.TwoView}>
              {row.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={Style.Scontainer}
                  activeOpacity={0.8}
                  onPress={() => item.navigateTo && navigation.navigate(item.navigateTo)}
                >
                  <View style={Style.ImageContanir}>
                    <Image source={item.icon} style={Style.ImageStyle} />
                  </View>
                  <View style={Style.TextViewContanir}>
                    <Text style={Style.TextContanir}>{item.name}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default MoreScreen;
