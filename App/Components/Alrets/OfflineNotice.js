import React, { Component } from 'react'
import { StyleSheet, View, Text } from 'react-native'
import NetInfo from '@react-native-community/netinfo'
import Style from './OfflineNoticeStyle'

class OfflineNotice extends Component {
  _subscription = null
  constructor(props) {
    super(props)
    this.state = {
      connection_status: false,
    }
  }
  componentDidMount() {
    this._subscription = NetInfo.addEventListener(this._handleConnectivityChange)
  }
  _handleConnectivityChange = (state) => {
    // console.log('state connected: ', state.isConnected)
    this.setState({ connection_status: state.isConnected })
  }
  componentWillUnmount() {
    console.log('willUnmount status:', this.state.connection_status)
    this._subscription && this._subscription()
  }
  render() {
    return (
      <View>
        {this.state.connection_status === false ? (
          <View style={Style.alertView}>
            <Text style={Style.errorText}>
              Connection Problem:
              {this.state.connection_status ? 'Connected' : 'Please Connect to Internet'}
            </Text>
          </View>
        ) : null}
      </View>
    )
  }
}

export default OfflineNotice
