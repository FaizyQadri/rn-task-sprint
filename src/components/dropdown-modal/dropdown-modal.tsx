import {
    Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import Modal from 'react-native-modal';

import Tick from '../../assets/svg/tick';

interface DropDownModalProps {
  onClose?: () => void;
  isVisible: boolean;
  rightBtnText?: string;
  onCancelButton?: () => void;
  onDangerButton?: () => void;
  onBackDropPress?: () => void;
  onConfirm?: () => void;
  onSelect: (value: string) => void;
  selectedValue: string;
}

const DropdownModal = (props: DropDownModalProps) => {
  const {
    isVisible,
    onBackDropPress,
    onCancelButton,
    onClose,
    onConfirm,
    onDangerButton,
    rightBtnText,
    onSelect,
    selectedValue,
  } = props;

  const DropData = [
    {id: 1, title: 'Any'},
    {id: 2, title: 'Business'},
    {id: 3, title: 'First'},
    {id: 4, title: 'Premium Economy'},
    {id: 5, title: 'Economy'},
  ];

  return (
    <Modal
    // pointerEvents={Platform.OS=="android" ? 'none' : 'auto'}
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
        {DropData.map(item => {
          const selected = selectedValue === item.title;
          return (
            <View key={item.id} style={[styles.options]}>
              <Pressable
                style={[styles.box, selected && styles.selected]}
                onPress={() => onSelect(item.title)}
                android_ripple={{
                  color: '#e0e0e0',
                }}>
                <Text style={[styles.text, selected && styles.selectedText]}>
                  {item.title}
                </Text>
                {selected && <Tick />}
              </Pressable>
            </View>
          );
        })}
      </View>
    </Modal>
  );
};

export default DropdownModal;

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
  options: {
    backgroundColor: '#F3F3F3',

    borderRadius: 18,
    marginBottom: 20,
    overflow: 'hidden', // Ensures the ripple effect is contained
  },
  text: {
    color: '#1D1929',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    includeFontPadding: false,
    zIndex: 999,
  },
  selected: {
    backgroundColor: '#232323',
    borderRadius: 18,
    overflow: 'visible',
    // borderWidth: 1,
    // borderColor: '#1D1929',
  },
  selectedText: {
    color: '#ffff',
  },
  box: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 18,
  },
});
