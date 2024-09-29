import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import CloseSign from '../../assets/svg/close-sign';
import Avatar from '../../assets/svg/avatar';
import ImageUpload from '../../assets/svg/image-upload';
import DownArrow from '../../assets/svg/down-arrow';
import DropdownModal from '../dropdown-modal/dropdown-modal';
import Calendar from '../../assets/svg/calendar';
import Star2 from '../../assets/svg/star2';

interface ShareModalProps {
  onClose?: () => void;
  isVisible: boolean;
  rightBtnText?: string;
  onCancelButton?: () => void;
  onDangerButton?: () => void;
  onBackDropPress?: () => void;
  onConfirm?: () => void;
}

const ShareModal = (props: ShareModalProps) => {
  const {
    isVisible,
    onBackDropPress,
    onCancelButton,
    onClose,
    onConfirm,
    onDangerButton,
    rightBtnText,
  } = props;

  const [showDrop, setShowDrop] = useState(false);
  const onShowDrop = () => setShowDrop(true);
  const onCloseDrop = () => setShowDrop(false);
  const [selectedClass, setSelectedClass] = useState('');
  const handleClassSelection = (selectedValue: string) => {
    setSelectedClass(selectedValue);
  };

  const [rating, setRating] = useState<number>(0);

  const handleRatingPress = (value: number) => {
    setRating(value);
  };


  return (
    <Modal
      backdropOpacity={0.3}
      useNativeDriver
      useNativeDriverForBackdrop
      animationIn={'zoomIn'}
      animationOut={'rotate'}
      style={[styles.root]}
      onBackButtonPress={onClose}
      onBackdropPress={onBackDropPress}
      onDismiss={onClose}
      isVisible={isVisible}>
      <View style={styles.dialogueBox}>
        <Pressable
          onPress={onClose}
          android_ripple={{color: '#232323'}}
          style={styles.closeBtn}>
          <CloseSign width={22} height={22} />
        </Pressable>
        <Text style={styles.title}>Share</Text>
        <View style={styles.userDetail}>
          <Avatar
            width={38}
            height={38}
            style={{
              marginRight: 10,
            }}
          />
          <Text style={[styles.text]}>{'Dianne Russell'}</Text>
        </View>
        <View style={styles.imgPicker}>
          <ImageUpload width={30} height={30} />
          <Text style={styles.drop}>
            Drop Your Image Here Or <Text style={styles.browse}>Browse</Text>
          </Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Departure Airport"
          placeholderTextColor={'#A5A3A9'}
          maxLength={40}
        />

        <TextInput
          style={styles.input}
          placeholder="Arrival Airport"
          placeholderTextColor={'#A5A3A9'}
          maxLength={40}
        />

        <TextInput
          style={styles.input}
          placeholder="Airline"
          placeholderTextColor={'#A5A3A9'}
          maxLength={40}
        />

        <TouchableOpacity
          onPress={onShowDrop}
          style={[styles.input, styles.row]}>
          <Text
            style={[styles.class, selectedClass.length > 0 && styles.selected]}>
            {selectedClass.length > 0 ? selectedClass : 'Class'}
          </Text>
          <DownArrow />
        </TouchableOpacity>
        <View style={styles.dateRatingConatiner}>
          <TouchableOpacity style={styles.travelDateWrapper}>
            <Text style={styles.travleText}>Travel Date</Text>
            <Calendar width={29} height={29} />
          </TouchableOpacity>
          <View style={styles.dateRatingConatiner}>
            <Text style={styles.rating}>Rating</Text>

            <View style={styles.starContainer}>
              {[1, 2, 3, 4, 5].map(star => (
                <Star2
                  key={star}
                  activeColor={star <= rating ? '#FFDC24' : '#ffff'}
                  storkeColor={star <= rating ? '#FFDC24' : '#FFDC24'}
                  onPress={() => handleRatingPress(star)}
                  style={styles.starBtn}
                  width={20}
                  height={20}
                />
              ))}
            </View>
            {/* <Calendar/> */}
          </View>
        </View>

        <View style={styles.btnContainer}>
          <TouchableOpacity style={styles.submitBtn}>
            <Text style={styles.submit}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
      {showDrop && (
        <DropdownModal
          isVisible={showDrop}
          onClose={onCloseDrop}
          onBackDropPress={onCloseDrop}
          onSelect={handleClassSelection}
          selectedValue={selectedClass}
        />
      )}
    </Modal>
  );
};

export default ShareModal;

const styles = StyleSheet.create({
  root: {
    margin: 0,
  },
  dialogueBox: {
    backgroundColor: '#ffff',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginHorizontal: 10,
  },
  title: {
    color: '#1D1929',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    includeFontPadding: false,
  },
  text: {
    color: '#1D1929',
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 12,
    includeFontPadding: false,
  },
  userDetail: {
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  closeBtn: {
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  imgPicker: {
    borderStyle: 'dashed',
    borderRadius: 14,
    borderColor: '#BEC5E9',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // paddingVertical: 25,
    backgroundColor: '#F8F8FF',
    marginBottom: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  drop: {
    color: '#0F0F0F',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    includeFontPadding: false,
    marginTop: 10,
  },
  browse: {
    color: '#364AFF',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    includeFontPadding: false,
    textDecorationLine: 'underline',
    textDecorationColor: '#364AFF',
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 20,
  },
  submitBtn: {
    backgroundColor: '#232323',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submit: {
    color: '#ffff',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-Bold',
    textAlign: 'center',
  },
  travleText: {
    color: '#A5A3A9',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-Regular',
    textAlign: 'center',
    paddingHorizontal: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8E8EA',
    paddingHorizontal: 15,
    paddingVertical: 7,
    textAlign: 'left',
    textAlignVertical: 'center',
    borderRadius: 18,
    color: '#232323',
    fontSize: 12,
    fontFamily: 'PlusJakartaSans-Regular',
    marginBottom: 20,
  },
  class: {
    color: '#A5A3A9',
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-Regular',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selected: {
    color: '#232323',
    fontFamily: 'PlusJakartaSans-Bold',
  },
  dateRatingConatiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // marginBottom:20
    // marginVertical:20,
  },
  travelDateWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8EA',
    borderRadius: 18,
    backgroundColor: '#fff',
    paddingVertical: 5,
    paddingRight: 5,
  },
  rating: {
    color: '#232323',
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 16,
    marginRight:5
  },
  starContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // ma: 10,
  },
  starBtn: {
    marginTop:6
    // marginRight: 5,
    // marginVertical: 10,
  },
});
