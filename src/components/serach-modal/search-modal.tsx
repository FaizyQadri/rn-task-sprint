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
import DownArrow from '../../assets/svg/down-arrow';
import CloseSign from '../../assets/svg/close-sign';
import DropdownModal from '../dropdown-modal/dropdown-modal';

interface SearchModalProps {
  onClose?: () => void;
  isVisible: boolean;
  rightBtnText?: string;
  onCancelButton?: () => void;
  onDangerButton?: () => void;
  onBackDropPress?: () => void;
  onConfirm?: () => void;
}

const SearchModal = (props: SearchModalProps) => {
  const {isVisible, onClose, onBackDropPress} = props;
  const [showDrop, setShowDrop] = useState(false);
  const onShowDrop = () => setShowDrop(true);
  const onCloseDrop = () => setShowDrop(false);
  const [selectedClass, setSelectedClass] = useState('');

  const handleClassSelection = (selectedValue: string) => {
    setSelectedClass(selectedValue);
    // setShowDrop(false); // Close dropdown after selection
  };

  const handleBackdropPress = () => {
    onBackDropPress&& onBackDropPress();
   onClose && onClose();
  };

  return (
    <Modal
      // pointerEvents={isVisible ? 'auto' : 'none'}
      backdropOpacity={0.3}
      useNativeDriver
      useNativeDriverForBackdrop
      animationIn={'zoomIn'}
      animationOut={'zoomOut'}
      style={[styles.root]}
      onBackButtonPress={onClose}
      // onBackdropPress={handleBackdropPress}
      onDismiss={onClose}
      isVisible={isVisible}>
      <View style={styles.dialogueBox}>
        <View style={styles.row}>
          <Text style={styles.search}>Search</Text>
          <Pressable
            onPress={onClose}
            android_ripple={{color: '#232323'}}
            style={styles.closeBtn}>
            <CloseSign width={22} height={22} />
          </Pressable>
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

export default SearchModal;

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
    marginHorizontal: 20,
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
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8E8EA',
    paddingHorizontal: 20,
    paddingVertical: 10,
    textAlign: 'left',
    textAlignVertical: 'center',
    borderRadius: 18,
    color: '#232323',
    fontSize: 14,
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
  search: {
    color: '#232323',
    fontSize: 20,
    fontFamily: 'PlusJakartaSans-Bold',
    paddingBottom: 20,
  },
  closeBtn: {
    top: -10,
  },
  selected: {
    color: '#232323',
    fontFamily: 'PlusJakartaSans-Bold',
  },
});
