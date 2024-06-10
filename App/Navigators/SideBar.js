// import React, { Component } from 'react'
// import { View, ScrollView } from 'react-native'
// import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer'
// import { Avatar, Title, Caption, Divider } from 'react-native-paper'
// import { PropTypes } from 'prop-types'
// import { connect } from 'react-redux'
// import { getToken } from '../Stores/Login/Selectors'
// import { loggedInUserId, loggedInUserDisplayName, loggedInUserAvatarUrl } from '../Utils/Utils'
// import Style from './NavigationStyle'
// import { Images, ApplicationStyles } from '../Theme'

// class SideBar extends Component {
//   render() {
//     const { token } = this.props
//     let uid, displayName, avatarUrl
//     if (token) {
//       uid = loggedInUserId(token)
//       displayName = loggedInUserDisplayName(token)
//       avatarUrl = loggedInUserAvatarUrl(token)
//     }
//     return (
//       <View style={Style.drawerFirstView}>
//         <ScrollView style={Style.drawerContent}>
//           <View style={Style.userInfoSection}>
//             <View style={Style.drawerSecondView}>
//               <Avatar.Image size={80} source={avatarUrl ? { uri: avatarUrl } : Images.avatar} />
//             </View>
//             <Title style={Style.title}>{displayName}</Title>
//             <Caption style={Style.caption}>{uid}</Caption>
//           </View>
//           <Divider style={ApplicationStyles.divider} />
//           <View style={Style.drawerItems}>
//             <DrawerContentScrollView {...this.props}>
//               <DrawerItemList {...this.props} />
//             </DrawerContentScrollView>
//           </View>
//         </ScrollView>
//       </View>
//     )
//   }
// }

// SideBar.propTypes = {
//   token: PropTypes.string,
// }

// const mapStateToProps = (state) => {
//   return {
//     token: getToken(state),
//   }
// }

// export default connect(mapStateToProps)(SideBar)
