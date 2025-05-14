// DetailPageStyles.js
import {StyleSheet, Dimensions} from 'react-native';
import Color from '../../Theme/Color';

const {width, height} = Dimensions.get('window');
const smallImageSize = width * 0.2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  headerContainer: {
    alignItems: 'center',
    marginVertical: 10,
    position: 'relative',
    height: height * 0.36,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 15,
    position: 'absolute',
    top: 5,
    zIndex: 1,
  },
  headerImage: {
    width: width * 0.94,
    height: height * 0.35,
    resizeMode: 'cover',
    borderRadius: 10,
  },
  smallImagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 100,
    padding: 10,
  },
  smallImage: {
    width: smallImageSize,
    height: smallImageSize,
    borderRadius: 10,
    marginHorizontal: 6,
  },
  detailsContainer11: {
    flexDirection: 'row',
    padding: 10,
    marginLeft: 24,
    marginRight: 24,
  },
  detailsContainer: {
    flexDirection: 'row',
    padding: 10,
    marginLeft: 24,
    marginTop: 10,
    marginRight: 24,
    
  },
  detailHeader: {
    width: '70%',
  },
  reviewButton: {
    width: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  locationContainer: {
    width: '70%',
  },
  ratingContainer: {
    width: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  starIcon: {
    height: 18,
    width: 18,
    tintColor: Color.secondary,
    marginRight: 6,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 24,
    marginBottom: 10,
  },
  locationIcon: {
    height: 24,
    width: 24,
    tintColor: Color.secondary,
    marginRight: 6,
  },
  descriptionContainer: {
    padding: 10,
    marginLeft: 24,
    marginRight: 24,

  
  },
    descriptionContainer3: {
    padding: 10,
    marginLeft: 24,
    marginRight: 24,
  
  
  },
   descriptionContainer2: {
  
    padding: 3, 
    marginLeft: 24, 
    marginRight: 24, 
    flexDirection: 'row', 
    flexWrap: 'wrap' 
  
  },
descriptionContainer2text2:
  { fontSize: 14, color: 'gray' },

   descriptionContainer2text:
  {
            backgroundColor: '#eee',
            padding: 6,
            margin: 4,
            borderRadius: 8,
            fontSize: 14
          },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'black',
  },
  sectionContent: {
    fontSize: 12,
    color: 'black',
  },
  DR: {
    color: Color.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
});

export default styles;
