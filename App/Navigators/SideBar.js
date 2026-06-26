import React from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { Avatar, Title, Caption, Divider } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../RTK/authThunk/authThunk';
import Style from './NavigationStyle';
import Colors from '../Theme/Color';
// import icons from '../../Assest/icons';

export default function SideBar(props) {
  const dispatch = useDispatch();
  const { user_auth, profile } = useSelector(state => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      // Reset navigation state to go back to LoginScreen
      props.navigation.reset({
        index: 0,
        routes: [{ name: 'AuthStack' }],
      });
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  const displayName = profile?.full_name || 'Guest User';
  const email = profile?.email || user_auth?.email || '';
  const role = profile?.role || '';

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {/* <Avatar.Image
              size={80}
              source={require('../../Assest/Images/bhai.jpeg')}
            /> */}
          </View>
          <Title style={styles.title}>{displayName}</Title>
          <Caption style={styles.emailText}>{email}</Caption>
          {role ? (
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{role}</Text>
            </View>
          ) : null}
        </View>
        <Divider style={styles.divider} />

        {/* Render standard drawer items */}
        <View style={styles.drawerItems}>
          <DrawerContentScrollView {...props}>
            <DrawerItemList {...props} />
          </DrawerContentScrollView>
        </View>
      </ScrollView>

      {/* Logout Button */}
      <TouchableOpacity
        style={styles.logoutButton}
        activeOpacity={0.8}
        onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    flex: 1,
  },
  profileSection: {
    paddingLeft: 20,
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'flex-start',
  },
  avatarContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#013A4D',
    marginTop: 4,
  },
  emailText: {
    fontSize: 13,
    color: '#57595D',
  },
  roleBadge: {
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#dbeafe',
    borderRadius: 12,
  },
  roleText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#4B78F9',
  },
  divider: {
    marginHorizontal: 15,
    height: 1,
    backgroundColor: '#e5e7eb',
  },
  drawerItems: {
    flex: 1,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#dc3545',
  },
});
