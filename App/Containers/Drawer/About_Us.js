import React from 'react';
import { View, Image, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import icons from '../../Assest/icons';
import Color from '../../Theme/Color';
import style from './HomeScreenStyle';

const socialMediaLinks = {
  facebook: 'https://www.facebook.com/profile.php?id=100011111220496',
  youtube: 'https://www.youtube.com/@TalentTubePak',
  tiktok: 'https://www.tiktok.com/@javediqbal4335?_t=ZS-8tWNQZfQHII&_r=1',
  whatsapp: 'https://wa.me/03352000832',
};

const AboutUsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image source={icons.programming} style={styles.imageView} />
        <Text style={[styles.overlayText, { top: '30%' }]}>About Us</Text>
        <Text style={[styles.overlayText2, { top: '60%' }]}>Meet the Team that makes it happen!</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.text1}>Who are we?</Text>
        <Text style={styles.text2}>
          We are a team of skilled developers specializing in multiple programming languages, dedicated to delivering high-quality software solutions. 
          As the proud owners of NextGen, our innovative software house, we are committed to developing cutting-edge applications that meet modern industry standards.
        </Text>
        <Text style={styles.text2}>
          With a strong portfolio of successfully launched applications, many of which are already available on the Google Play Store, we continue to push the boundaries of technology, ensuring efficiency, reliability, and excellence in every project we undertake.
        </Text>
      </View>

      <View style={styles.TeamView}>
        <Text style={styles.text1}>Team Members</Text>
        <View style={styles.ImageContainer}>
          <Image source={icons.TanzeelSahb} resizeMode="center" style={styles.ImageView2} />
          <Text style={styles.ImageText1}>SUPERVISOR:</Text>
          <Text style={styles.ImageText2}>Prof. Tanzeel Ur Rehman</Text>
        </View>
      </View>

      <View style={styles.row}>
        {[{ icon: icons.Moavia, title: 'BSCS', name: 'Ameer Moavia' },
          { icon: icons.javediqbal, title: 'BSCS', name: 'Javed Iqbal' }
        ].map((member, index) => (
          <View key={index} style={[styles.ImageContainer, { width: '44%', marginLeft: index === 1 ? '4%' : 0 }]}>
            <Image source={member.icon} resizeMode="center" style={styles.ImageView2} />
            <Text style={styles.ImageText1}>{member.title}</Text>
            <Text style={styles.ImageText2}>{member.name}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginLeft: '4%', marginRight: '4%', marginTop: '4%' }}>
        <View>
          <Text style={styles.text1}>Contact Us</Text>
        </View>
        <View style={styles.mview}>
          {[{ icon: icons.facebook, link: socialMediaLinks.facebook },
            { icon: icons.whatsapp, link: socialMediaLinks.whatsapp },
            { icon: icons.youtube, link: socialMediaLinks.youtube },
            { icon: icons.tiktok, link: socialMediaLinks.tiktok },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.mvm}
              activeOpacity={0.7}
              onPress={() => Linking.openURL(item.link)}
            >
              <View style={style.v1}>
                <Image source={item.icon} style={styles.SmallImageView} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      <View style={{ marginBottom: 10 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  imageWrapper: { position: 'relative', width: '100%' },
  imageView: { height: 250, width: '100%', borderBottomLeftRadius: 10, borderBottomRightRadius: 10, opacity: 0.8 },
  overlayText: { position: 'absolute', left: '20%', transform: [{ translateX: -50 }, { translateY: -10 }], backgroundColor: 'rgba(0, 0, 0, 0.5)', padding: 10, borderRadius: 10, color: Color.white, fontSize: 20, fontWeight: 'bold' },
  overlayText2: { position: 'absolute', left: '15%', transform: [{ translateX: -50 }, { translateY: -10 }], backgroundColor: 'rgba(226, 211, 211, 0.73)', padding: 10, borderRadius: 10, color: Color.black, fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  content: { marginTop: 20, marginHorizontal: '4%' },
  text1: { fontSize: 18, color: Color.secondary, fontWeight: 'bold' },
  text2: { fontSize: 14, color: Color.black, fontWeight: '400', marginTop: '2%', textAlign: 'justify' },
  TeamView: { alignItems: 'center' },
  ImageContainer: { height: 170, width: '60%', alignItems: 'center', borderRadius: 10, backgroundColor: Color.background1, marginTop: '3%', elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: '3%' },
  ImageView2: { height: 110 },
  ImageText1: { fontSize: 16, color: Color.black, fontWeight: '800' },
  ImageText2: { fontSize: 16, color: Color.black, fontWeight: '600' },
  mview: { flexDirection: 'row', height: 90, alignItems: 'center', justifyContent: 'center', width: '100%' },
  SmallImageView: { height: 28, width: 28 },
  mvm: {
    flexDirection: 'column',
    marginLeft: 30,
    borderRadius: 20,
   
  },
});

export default AboutUsScreen;
