import React, {useState} from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';
import Colors from '../../Theme/Color';
import styles from './HomeScreenStyle';
import Feather from 'react-native-vector-icons/Feather';

const HomeScreen = () => {
  const [name, setName] = useState('');

  const show = () => {
    Alert.alert('Show Name: ', name);
  };
  return (
    <View style={styles.container}>
      <View style={styles.container2}>
        <View style={styles.imageView}>
          <Image
            source={require('../../Assest/Images/bhai.jpeg')}
            style={styles.image}
          />
        </View>
        <View style={styles.view}>
          <Text style={styles.textView1}>Hi, Javed iqbal</Text>
        </View>
        <View style={styles.viewstyle}></View>
      </View>
      <View style={styles.mainview}>
        <View style={styles.view3}></View>
        <View style={styles.view4}>
          <Text style={styles.text2}>Where do you want to Go ?</Text>
        </View>
      </View>
      <View style={styles.view5}>
        <TouchableOpacity style={styles.touch2}>
          <Feather name="search" size={24} />
        </TouchableOpacity>
        <TextInput
          style={styles.text5}
          placeholder="Search"
          value={name}
          color="black"
          keyboardType="email-address"
          onChangeText={text => setName(text)}
        />
        <TouchableOpacity style={styles.touch3}>
          <Feather name="mic" size={24} />
        </TouchableOpacity>
      </View>
      <View style={styles.mview}>
        <TouchableOpacity style={styles.mv} activeOpacity={0.7}>
          <View style={styles.v1}>
            <Image
              source={require('../../Assest/Images/cr.png')}
              style={styles.v2}
            />
          </View>
          <View style={styles.v3}>
            <Text style={styles.v4}>Car</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mvm} activeOpacity={0.7}>
          <View style={styles.v1}>
            <Image
              source={require('../../Assest/Images/Hotel.jpg')}
              style={styles.v2}
            />
          </View>
          <View style={styles.v3}>
            <Text style={styles.v4}>Hotel</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mvm} activeOpacity={0.7}>
          <View style={styles.v1}>
            <Image
              source={require('../../Assest/Images/food.jpg')}
              style={styles.v2}
            />
          </View>
          <View style={styles.v3}>
            <Text style={styles.v4}>Food</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mvm} activeOpacity={0.7}>
          <View style={styles.v1}>
            <Image
              source={require('../../Assest/Images/moree.png')}
              style={styles.v2}
            />
          </View>
          <View style={styles.v3}>
            <Text style={styles.v4}>More</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.v6}>
        <View style={styles.v7}>
          <Text style={styles.v8}>Famous spots</Text>
        </View>
        <View style={styles.v9}>
          <Text style={styles.v10}>See More</Text>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <TouchableOpacity style={styles.v111} activeOpacity={0.9}>
          <Image
            source={require('../../Assest/Images/okz8.jpg')}
            style={styles.v12}
          />
          <View style={styles.v13}>
            <View style={styles.v14}>
              <Text style={styles.v15}>Utman khel Top</Text>
            </View>
            <View style={styles.v16}>
              <Image
                source={require('../../Assest/Images/material-symbols_bookmark.jpg')}
                style={styles.v18}
              />
            </View>
          </View>
          <View style={styles.v19}>
            <View>
              <Image source={require('../../Assest/Images/location.png')} />
            </View>
            <View>
              <Text style={styles.v20}>Orakzai</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.v11} activeOpacity={0.9}>
          <Image
            source={require('../../Assest/Images/okz10.jpg')}
            style={styles.v12}
          />
          <View style={styles.v13}>
            <View style={styles.v14}>
              <Text style={styles.v15}>Sampog Top</Text>
            </View>
            <View style={styles.v16}>
              <Image
                source={require('../../Assest/Images/material-symbols_bookmark.jpg')}
                style={styles.v18}
              />
            </View>
          </View>
          <View style={styles.v19}>
            <View>
              <Image source={require('../../Assest/Images/location.png')} />
            </View>
            <View>
              <Text style={styles.v20}>Orakzai</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.v11} activeOpacity={0.9}>
          <Image
            source={require('../../Assest/Images/okz6.jpg')}
            style={styles.v12}
          />
          <View style={styles.v13}>
            <View style={styles.v14}>
              <Text style={styles.v15}>Samana Top</Text>
            </View>
            <View style={styles.v16}>
              <Image
                source={require('../../Assest/Images/material-symbols_bookmark.jpg')}
                style={styles.v18}
              />
            </View>
          </View>
          <View style={styles.v19}>
            <View>
              <Image source={require('../../Assest/Images/location.png')} />
            </View>
            <View>
              <Text style={styles.v20}>Orakzai</Text>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <View style={styles.v21}>
        <TouchableOpacity activeOpacity={0.8} style={styles.v22}>
          <Image source={require('../../Assest/Images/Home.png')} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} style={styles.v23}>
          <Image source={require('../../Assest/Images/homeside.png')} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} style={styles.v23}>
          <Image source={require('../../Assest/Images/share.png')} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} style={styles.v23}>
          <Image source={require('../../Assest/Images/man.png')} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;
