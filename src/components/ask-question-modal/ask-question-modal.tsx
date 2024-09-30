import {
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  Animated,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Modal from 'react-native-modal';
import CloseSign from '../../assets/svg/close-sign';
import Avatar from '../../assets/svg/avatar';
import ImageUpload from '../../assets/svg/image-upload';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import Corner from '../../assets/svg/corner';

interface AskQuestionModalProps {
  onClose?: () => void;
  isVisible: boolean;
  rightBtnText?: string;
  onCancelButton?: () => void;
  onDangerButton?: () => void;
  onBackDropPress?: () => void;
  onConfirm?: () => void;
}

const AnimatedModal = Animated.createAnimatedComponent(Modal);

const AskQuestionModal = gestureHandlerRootHOC(
  (props: AskQuestionModalProps) => {
    const {
      isVisible,
      onBackDropPress,
      onCancelButton,
      onClose,
      onConfirm,
      onDangerButton,
      rightBtnText,
    } = props;

    const [inputHeight, setInputHeight] = useState(100);
    const panResponder = useRef(
      PanResponder.create({
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (evt, gestureState) => {
          // Adjust height dynamically based on the vertical drag distance
          const newHeight = inputHeight + gestureState.dy;
          if (newHeight > 50) {
            setInputHeight(newHeight);
          }
        },
      }),
    ).current;

    // Keyboard event listeners
    useEffect(() => {
      const keyboardDidShowListener = Keyboard.addListener(
        'keyboardDidShow',
        () => {
          // Optionally adjust height when keyboard opens
        },
      );
      const keyboardDidHideListener = Keyboard.addListener(
        'keyboardDidHide',
        () => {
          // Optionally reset or adjust height when keyboard closes
        },
      );

      return () => {
        keyboardDidShowListener.remove();
        keyboardDidHideListener.remove();
      };
    }, []);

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
        <Animated.View style={styles.dialogueBox}>
          <Pressable
            onPress={onClose}
            android_ripple={{color: '#232323'}}
            style={styles.closeBtn}>
            <CloseSign width={22} height={22} />
          </Pressable>
          <Text style={styles.title}>Ask A Question</Text>
          <Animated.View style={styles.userDetail}>
            <Avatar
              width={48}
              height={48}
              style={{
                marginRight: 10,
              }}
            />
            <Text style={[styles.text]}>{'Dianne Russell'}</Text>
          </Animated.View>
          <Animated.View style={styles.imgPicker}>
            <ImageUpload />
            <Text style={styles.drop}>
              Drop Your Image Here Or <Text style={styles.browse}>Browse</Text>
            </Text>
          </Animated.View>
          <View
            style={styles.inputWrapper}
            // {...panResponder.panHandlers}
          >
            <TextInput
              style={[styles.textInput, {height: inputHeight}]}
              multiline
              placeholder="Write your massage "
              placeholderTextColor={'#A5A3A9'}
              // {...panResponder.panHandlers}
            />

            <Corner
              style={{
                right: '-93%',
                marginBottom: 10,
              }}
            />
          </View>
          <View style={styles.btnContainer}>
            <TouchableOpacity style={styles.submitBtn}>
              <Text style={styles.submit}>Submit</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Modal>
    );
  },
);

export default AskQuestionModal;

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
  title: {
    color: '#1D1929',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 20,
    includeFontPadding: false,
  },
  text: {
    color: '#1D1929',
    fontFamily: 'PlusJakartaSans-ExtraBold',
    fontSize: 15,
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
    paddingVertical: 25,
    backgroundColor: '#F8F8FF',
    marginBottom: 20,
  },
  drop: {
    color: '#0F0F0F',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    includeFontPadding: false,
    marginTop: 20,
  },
  browse: {
    color: '#364AFF',
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    includeFontPadding: false,
    textDecorationLine: 'underline',
    textDecorationColor: '#364AFF',
  },
  textInput: {
    textAlignVertical: 'top',
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: '#232323',
    marginHorizontal: 10,
    marginTop: 10,
    padding: 10,
  },
  resizeHandle: {
    height: 20,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -10,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  corner: {
    alignItems: 'flex-end',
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
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
