import {StyleSheet, Dimensions, Platform} from 'react-native';
import Color from '../../Theme/Color';

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Color.white,
      },
      headerImageContainer: {
        position: 'relative',
      },
    headerButtonsContainer: {
        position: 'absolute',
        top: 16,
        left: 16,
        right: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      headerButton: {
        padding: 8,
        backgroundColor: 'white',
        borderRadius: 8,
      },
      pagination: {
        position: 'absolute',
        bottom: 16,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
      },
      paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
      },
      activeDot: {
        backgroundColor: Color.white,
        borderRadius: 4,
      },
      inactiveDot: {
        backgroundColor: Color.black,
      },
      detailsContainer: {
        padding: 16,
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Color.black,
        marginBottom: 8,
      },
      sectionContent: {
        fontSize: 16,
        color: Color.black,
        marginBottom: 8,
      },
      phoneContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
      },
      phoneIcon: {
        width: 24,
        height: 24,
        marginRight: 8,
      },
      phoneText: {
        fontSize: 16,
        color: Color.primary,
      },
        star222: {height: 13, width: 12, tintColor: Color.secondary},
      detailsContainer1: {
        flexDirection: 'row',
        padding: 10,
       
        marginTop: 15,
       
      },
      MainView:{ marginLeft: '4%', marginRight: '4%' },
      detailHeader2: {
        width: '70%',
      },
      DR3: {
          color: Color.secondary,
          fontSize: 14,
          fontWeight: 'bold',
        },
        reviewButton4: {
            width: '30%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
          },
          j1:{flexDirection:'row',width:'100%',height:60},
          j2:{width:'70%'},
          j3:{fontSize:20,fontWeight:'500',color:Color.black},
          j4:{width:'30%',flexDirection:'row'},
          j5:{width:'50%',justifyContent:'center',alignItems:'flex-end'},
          j6:{height: 24, width: 24},
          j7:{width:'50%',justifyContent:'center',alignItems:'center'},
          j8:{fontWeight:'500',fontSize:16,color:Color.black},
          j9:{height:40,width:'50%'},
          j10:{fontSize:14,fontWeight:'400',color:Color.secondary},
          j11:{width:'100%',flexDirection:'column'},
          j12:{fontWeight:'400',fontSize:13,color:Color.black},
          j13:{height:40,width:'50%',marginTop:10},
          j14:{flexDirection:'row',width:'100%',height:40},
          j15:{height: 24, width: 24,tintColor:Color.secondary},
          j16:{width:'10%',justifyContent:'center'},
          j17:{width:'90%',justifyContent:'center'},
          
          servicesContainer: {
            marginVertical: 10,
          },
         
         
          
          j18: {
              backgroundColor: Color.button,
              height: 48,
              width: '92%',
              marginLeft: '4%',
              marginRight: '4%',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 52,
              marginTop: 24,
            },
            j19: {fontSize: 16, color: 'white', fontWeight: '500'},

});
