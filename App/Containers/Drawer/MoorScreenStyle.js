import {StyleSheet, Dimensions, Platform} from 'react-native';
import Color from '../../Theme/Color';

export default StyleSheet.create({
    Contanir:{flex: 1,backgroundColor:Color.white},
    MContanir:{margin:'4%'},
    Scontainer:{height:215,width:'48%',backgroundColor:Color.background1,borderRadius:10,elevation:2,margin:'1%'},
    ImageContanir:{height:150,width:'96%',backgroundColor:Color.background2,borderRadius:10,margin:'2%',alignItems:'center',justifyContent:'center'},
    ImageStyle:{height: 100, width: 100},
    TextViewContanir:{alignItems:'center',justifyContent:'center',height:70},
    TextContanir:{fontSize:20,fontWeight:'700',color:Color.black},
    TwoView:{flexDirection:'row',marginTop:'4%'},
    TwoViewFirst:{flexDirection:'row'},
});
