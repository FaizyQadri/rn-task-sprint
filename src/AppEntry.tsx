import {
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  StatusBar,
} from 'react-native';
import React from 'react';
import Home from './screen/home/home';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

const AppEntry = () => {
  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView style={styles.root}>
        <GestureHandlerRootView style={styles.root}>
          <StatusBar barStyle={'dark-content'} backgroundColor={'#ffff'} />
          <Home />
        </GestureHandlerRootView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AppEntry;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F2F4F8',
  },
});
